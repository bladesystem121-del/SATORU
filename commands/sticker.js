module.exports = {
  name: "sticker",
  aliases: ["s", "stiker"],
  description: "تحويل صورة لستيكر",
  category: "general",
  async execute(sock, msg, args, context) {
    const { from, reply } = context;
    try {
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      const imgMsg = msg.message?.imageMessage || quoted?.imageMessage;
      if (!imgMsg) return reply("❌ سيفط تصويرة و كتب عليها *.sticker* ولا ريpondi على تصويرة بـ *.sticker*");

      const buffer = await sock.downloadMediaMessage({ message: { imageMessage: imgMsg } });
      await sock.sendMessage(from, { sticker: buffer }, { quoted: msg });
    } catch (e) {
      reply("❌ مقدرتش ندير ستيكر، جرب تصويرة أخرى");
    }
  }
};
