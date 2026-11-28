module.exports = async (sock, m, args, from, config) => {
  await sock.sendMessage(from, { text: `❄️ ┆ 𝐒𝐀𝐓𝐎𝐑𝐔 𝐁𝐎𝐓\n\n❄️┆ 𝑳𝒐𝒏𝒈 𝑻𝒊𝒎𝒆 𝑵𝒐 𝒔𝒆𝒆 .. 𝑮𝑶𝑱𝑶` }, { quoted: m })
}
