module.exports = async (sock, m, args, from) => {
  await sock.sendMessage(from, {
    image: { url: "https://files.catbox.moe/d73a7bdecb0810322ab37eb4234f3827.jpg" },
    caption: `❄️ SATORU BOT ❄️

✦ .ping
✦ .sticker
✦ .tagall
✦ .kick
✦ .promote
✦ .demote
✦ .كت

Enjoy .. GOJO ❄️`
  })
}
