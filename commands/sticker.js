module.exports = async (sock, m, args, from) => {
  try {
    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const imgMsg = m.message?.imageMessage || quoted?.imageMessage;
    if (!imgMsg) return sock.sendMessage(from, { text: "❌ يرجى إرسال صورة وكتابة *.sticker* عليها، أو الرد على صورة بالأمر *.sticker*" }, { quoted: m });
    const buffer = await sock.downloadMediaMessage({ message: { imageMessage: imgMsg } });
    await sock.sendMessage(from, { sticker: buffer }, { quoted: m });
  } catch (e) {
    await sock.sendMessage(from, { text: "❌ لم أستطع تحويل الصورة إلى ملصق" }, { quoted: m });
  }
}
