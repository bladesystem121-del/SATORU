module.exports = {
  name: "sticker",
  aliases: ["s"],
  description: "تحويل الصورة إلى ملصق",
  category: "general",
  async execute(sock, msg, args, context) {
    const { from, reply } = context;
    try {
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      const imgMsg = msg.message?.imageMessage || quoted?.imageMessage;
      if (!imgMsg) return reply("❌ يرجى إرسال صورة وكتابة *.sticker* عليها، أو الرد على صورة بالأمر *.sticker*");

      const buffer = await sock.downloadMediaMessage({ message: { imageMessage: imgMsg } });
      await sock.sendMessage(from, { sticker: buffer }, { quoted: msg });
    } catch (e) {
      reply("❌ لم أستطع تحويل الصورة إلى ملصق، يرجى المحاولة بصورة أخرى");
    }
  }
};
