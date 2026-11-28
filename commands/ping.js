module.exports = {
  name: "ping",
  aliases: ["p"],
  description: "سرعة البوت",
  category: "general",
  async execute(sock, msg, args, context) {
    const { reply } = context;
    const start = Date.now();
    await reply("🏓 Pinging...");
    const speed = Date.now() - start;
    await reply(`🏓 *Pong!*\n⚡ السرعة: ${speed}ms\n✅ SATORU خدام ناضي`);
  }
};
