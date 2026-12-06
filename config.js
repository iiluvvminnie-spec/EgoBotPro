import { watchFile, unwatchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'
import fs from 'fs';
import * as cheerio from 'cheerio';
import fetch from 'node-fetch';
import axios from 'axios';
import moment from 'moment-timezone';

global.owner = [
  ['51916441521', 'Egoísta 👑', true]
]

global.mods = []
global.prems = []

// 👑 Solo Stellar
global.APIs = {
  stellar: 'https://api.stellarwa.xyz'
}
global.APIKeys = {
  'https://api.stellarwa.xyz': 'Egoista-Stellar'
}
global.api = {
  url: 'https://api.stellarwa.xyz',
  key: 'Egoista-Stellar'
}

// Sticker WM & prefijo
global.prefijo = ""; // déjalo en blanco para multi-prefijo
global.packname = "💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑";
global.footer = "> By Egoísta Bot 👑";
global.wm = "💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑";
global.author = "💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑"
global.botname = '💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑'
global.namebot = '💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑'
global.dev = '© Powered by Egoísta 👑'

global.link = 'https://chat.whatsapp.com/IVgxD0TWWuSA0lVoexudIS';
global.logo = 'https://files.evogb.win/yoMAez.jpg';
global.banner = 'https://files.evogb.win/yoMAez.jpg';
global.banner2 = 'https://files.evogb.win/yoMAez.jpg';
global.icon = 'https://files.evogb.win/yoMAez.jpg';
global.currency = 'Coins'

global.canalreg = '120363417208139711@newsletter'
global.namecanal = '💜 𝐄𝐆𝐎𝐈́𝐒𝐓𝐀 𝐁𝐎𝐓 👑'
global.canal = 'https://whatsapp.com/channel/0029Vb63Kf9KwqSQLOQOtk3N'
global.idcanal = '120363419009027760@newsletter'

global.ch = {
  cap1: '120363419009027760@newsletter',
}
global.my = {
  ch: '120363419009027760@newsletter',
  name: '꒰ 💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑 ꒱'
}

global.wait = "`Cargando... Espera un momento.`"
global.rwait = '⌛'
global.dmoji = '💜'
global.done = '✅'
global.error = '❌'
global.xmoji = '👑'

//############
try { global.imagen = fs.readFileSync('./src/img.jpg'); } catch { global.imagen = null; }
global.cheerio = cheerio;
global.fs = fs;
global.fetch = fetch;
global.axios = axios;
global.moment = moment;
//############
global.jadi = "sessions/session-sub"
global.Sesion = "sessions/session-bot"
global.sessions = "sessions/session-bot"
global.dbname = "lib/datos.json"

//Tiempo del bot
global.d = new Date(new Date + 3600000)
global.locale = 'es'
global.dia = d.toLocaleDateString(locale, { weekday: 'long' })
global.fecha = d.toLocaleDateString('es', { day: 'numeric', month: 'numeric', year: 'numeric' })
global.mes = d.toLocaleDateString('es', { month: 'long' })
global.año = d.toLocaleDateString('es', { year: 'numeric' })
global.tiempo = d.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true })
global.botdate = `⫹⫺ Date :  ${moment.tz('America/Lima').format('DD/MM/YY')}`
global.bottime = `𝗧 𝗜 𝗠 𝗘 : ${moment.tz('America/Lima').format('HH:mm:ss')}`

global.multiplier = 250
global.maxwarn = '2' // máxima advertencias

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.redBright("Update 'config.js'"))
  import(`${file}?update=${Date.now()}`)
})
