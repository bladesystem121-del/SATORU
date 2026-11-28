module.exports = async (sock, m, args, from) => {
  const start = Date.now();
  await sock.sendMessage(from, { text: "🏓 جارٍ قياس سرعة الاستجابة..." }, { quoted: m });
  const speed = Date.now() - start;
  await sock.sendMessage(from, { text: `🏓 *تم القياس بنجاح!*\n⚡ سرعة الاستجابة: ${speed}ms\n✅ البوت يعمل بشكل ممتاز` }, { quoted: m });
}
