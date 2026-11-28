module.exports = async (sock, m, args, from, config) => {
  await sock.sendMessage(from, { text: `❄️ ┆ 𝐒𝐀𝐓𝐎𝐑𝐔 𝐁𝐎𝐓\n\n❄️┆ 𝑳𝒊𝒔𝒕 𝑶𝒇 𝑪𝒐𝒎𝒎𝒂𝒏𝒅𝒔\n\n╭─── ❄️ ───╮\n│ .تست\n│ .القائمة\n╰─── ❄️ ───╯\n\n❄️┆ 𝑬𝒏𝒋𝒐𝒚 .. 𝑮𝑶𝑱𝑶` }, { quoted: m })
}
