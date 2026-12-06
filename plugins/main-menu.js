import got from "got";
import moment from "moment-timezone";
import fetch from "node-fetch";

let handler = async (m, { conn, args }) => {
  m.react("💜");

const fkontak = {
    key: {
      participants: "0@s.whatsapp.net",
      remoteJid: "status@broadcast",
      fromMe: false,
      id: "Halo"
    },
    message: {
      locationMessage: {
        name: "💜 𝗠𝗘𝗡𝗨 𝗘𝗚𝗢𝗜́𝗦𝗧𝗔 👑",
        jpegThumbnail: await (await fetch('https://files.evogb.win/yoMAez.jpg')).buffer(),
        vcard:
          "BEGIN:VCARD\n" +
          "VERSION:3.0\n" +
          "N:;Egoista;;;\n" +
          "FN:Egoista Bot\n" +
          "ORG:Egoista Bot\n" +
          "TITLE:\n" +
          "item1.TEL;waid=51916441521:+51 916 441 521\n" +
          "item1.X-ABLabel:Egoista Bot\n" +
          "X-WA-BIZ-DESCRIPTION:Egoista Bot\n" +
          "X-WA-BIZ-NAME:Egoista Bot\n" +
          "END:VCARD"
      }
    },
    participant: "0@s.whatsapp.net"
  };
  const targetUser = m.sender;
  const creatorNumber = '51916441521';
  const creatorMention = '@' + creatorNumber;
  const userMention = '@' + targetUser.split('@')[0];
  const mentionText = args[0] ? '@' + args[0] : userMention;

  const senderId = m.sender;
  const userNumber = senderId.split("@")[0];
  const userName = await conn.getName(senderId);

  const time = moment().tz("America/Lima").locale("es");
  const formattedDate = time.format("D [de] MMMM");
  const formattedTime = time.format("hh:mm A");
  const saludo = ucapan();

  if (!global.menutext) await global.menu();

  const header = `
╭━━〔 💜 𝗘𝗚𝗢𝗜́𝗦𝗧𝗔 𝗕𝗢𝗧 👑 〕━━⬣
┃ 👤 𝗨𝘀𝘂𝗮𝗿𝗶𝗼: ${mentionText}
┃ 👑 𝗖𝗿𝗲𝗮𝗱𝗼𝗿: ${creatorMention}
┃ 📱 𝗡𝘂𝗺𝗲𝗿𝗼: +${userNumber}
┃ 📆 𝗙𝗲𝗰𝗵𝗮: ${formattedDate}
┃ ⏰ 𝗛𝗼𝗿𝗮: ${formattedTime}
┃ 💬 𝗦𝗮𝗹𝘂𝗱𝗼: ${saludo}
╰━━━━━━━━━━━━━━━━━━⬣\n\n`;

  const footer = `Power By Egoísta 👑`;
  const txt = header + global.menutext + footer;

  const mention = [m.sender, creatorNumber + '@s.whatsapp.net'];

  try {
    const imageURL = "https://files.evogb.win/yoMAez.jpg";
    const imgBuffer = await got(imageURL).buffer();

    await conn.sendMessage(
      m.chat,
      {
        document: imgBuffer,
        caption: txt,
        fileLength: 99999999,
        contextInfo: {
          mentionedJid: mention,
          isForwarded: true,
          forwardingScore: 999,
          externalAdReply: {
            title: "💜 Egoísta Bot - Panel de comandos",
            body: "Explora todas las funciones del bot desde este menú",
            thumbnail: imgBuffer,
            sourceUrl: "",
            mediaType: 1,
            renderLargerThumbnail: true
          }
        }
      },
      { quoted: fkontak }
    );
  } catch (e) {
    console.error(e);
    conn.reply(m.chat, txt, m, { mentions: mention });
    conn.reply(m.chat, "⚠️ Error al enviar el menú: " + e, m);
  }
};

handler.command = /^(allmenu|menu|help|menú)$/i
export default handler;

function ucapan() {
  const hour = moment().tz("America/Lima").format("HH");
  if (hour >= 18) return "🌙 Buenas noches";
  if (hour >= 12) return "🌞 Buenas tardes";
  return "🌅 Buenos días";
}

global.menu = async function getMenu() {
  let text = "";

  const help = Object.values(global.plugins)
    .filter(plugin => !plugin.disabled)
    .map(plugin => ({
      help: Array.isArray(plugin.help) ? plugin.help.filter(Boolean) : [],
      tags: Array.isArray(plugin.tags) ? plugin.tags.filter(Boolean) : [],
    }));

  const tags = {};
  for (const plugin of help) {
    for (const tag of plugin.tags || []) {
      if (tag) tags[tag] = tag.toUpperCase();
    }
  }

  const icons = {
    tools: "🛠️",
    fun: "🎲",
    game: "🎮",
    admin: "🛡️",
    sticker: "🖼️",
    group: "👥",
    internet: "🌐",
    download: "📥",
    anime: "🍙",
    roleplay: "🎭",
    default: "📂",
    nsfw: "🔞",
    config: "⚙️",
    descargas: "📥",
    búsqueda: "🔍"
  };

  for (const category of Object.keys(tags)) {
    const commands = help
      .filter(menu => menu.tags?.includes(category))
      .flatMap(menu => menu.help)
      .filter(cmd => typeof cmd === "string" && cmd.trim());

    if (commands.length) {
      const icon = icons[category] || icons.default;
      text += `╭──〔 ${icon} ${tags[category]} 〕──⬣\n`;
      text += commands.map(cmd => `┃ ✦ 〉 _${cmd}_`).join("\n");
      text += `\n╰──────────────────⬣\n\n`;
    }
  }

  global.menutext = text;
};
