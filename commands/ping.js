module.exports = {
  name: "ping",
  aliases: ["p"],
  description: "قياس سرعة البوت",
  category: "general",
  async execute(sock, msg, args, context) {
    const { reply } = context;
    const start = Date.now();
    await reply("🏓 جارٍ قياس سرعة الاستجابة...");
    const speed = Date.now() - start;
    await reply(`🏓 *تم القياس بنجاح!*\n⚡ سرعة الاستجابة: ${speed}ms\n✅ البوت يعمل بشكل ممتاز`);
  }
};
