const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const path = require('path')
const config = require('./config')
async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({ logger: pino({ level: 'silent' }), auth: state, printQRInTerminal: false })
  sock.ev.on('creds.update', saveCreds)
  if (!sock.authState.creds.registered) {
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(config.ownerNumber)
        console.log('=== الكود ديالك هو: ' + code + ' ===')
        console.log('سير لواتساب > الاجهزة المرتبطة > ربط باستعمال رقم الهاتف و دخلو')
      } catch (e) { console.log('خطأ في الكود:', e.message) }
    }, 3000)
  }
  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) start()
    }
    if (connection === 'open') { console.log('✅ البوت خدام: ' + config.botName) }
  })
  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ''
    if (!text.startsWith(config.prefix)) return
    const args = text.slice(1).trim().split(/ +/)
    let cmdName = args.shift().toLowerCase()
    if (cmdName === '\u0627\u0644\u0642\u0627\u0626\u0645\u0629') cmdName = 'menu'
    const from = m.key.remoteJid
    const file = path.join(__dirname, 'commands', cmdName + '.js')
    if (fs.existsSync(file)) {
      try { const cmd = require(file); await cmd(sock, m, args, from, config) } catch (e) { console.log('خطأ:', e) }
    }
  })
}
start()

const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bot is alive');
}).listen(process.env.PORT || 8080);
