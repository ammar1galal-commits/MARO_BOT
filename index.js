import { Client } from 'meowsab';
import { group, access } from "./system/control.js";
import UltraDB from "./system/UltraDB.js";
import sub from './sub.js';

/* =========== Client ========== */
const client = new Client({
  phoneNumber: '201200358803',
  prefix: [".", "/", "!"],
  fromMe: false, 
  owners: [
    { name: "MARO", lid: "19538242457650@lid", jid: "201200358803@s.whatsapp.net" },
  ],
  settings: { noWelcome: false },
  commandsPath: './plugins'
});

client.onGroupEvent(group);
client.onCommandAccess(access);

/* =========== Database ========== */
if (!global.db) {
    global.db = new UltraDB();
}

/* =========== Config ========== */
const { config } = client;
config.info = { 
  nameBot: "𝑴𝑨𝑹𝑶_𝑩𝑶𝑻", 
  nameChannel: "𝑴𝑨𝑹𝑶", 
  idChannel: "0029Vb7cmqaBVJlDaot6Zl1U",
  urls: {
    repo: "https://github.com/ammar1galal-commits/MARO_BOT.git",
    api: "https://emam-api.web.id",
    channel: "https://whatsapp.com/channel/0029Vb7cmqaBVJlDaot6Zl1U"
  },
  copyright: { 
    pack: '𝑴𝑨𝑹𝑶', 
    author: '𝑴𝑨𝑹𝑶'
  },
  images: [
    "https://iili.io/BtZNWps.th.jpg",
    "https://iili.io/BtZNWps.th.jpg",
    "https://iili.io/BtZNWps.th.jpg"
  ]
};

/* =========== Start ========== */
client.start();

setTimeout(async () => {
if (client.commandSystem) { 
sub(client)
  }
}, 2000);

/* =========== Catch Errors ========== */
process.on('uncaughtException', (e) => {
    if (e.message.includes('rate-overlimit')) {}
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err)
});