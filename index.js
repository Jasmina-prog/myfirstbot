require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// Commands
const startCommand = require('./commands/start');
const helpCommand = require('./commands/help');

// Features
const weather = require('./features/weather');
const joke = require('./features/joke');
const quote = require('./features/quote');

// Utils
const mainMenu = require('./utils/menu');

const token = process.env.BOT_TOKEN;
if (!token) throw new Error('BOT_TOKEN is missing in .env');

const bot = new TelegramBot(token, { polling: true });

bot.setMyCommands([
  { command: 'start', description: 'Boshlash va menyu' },
  { command: 'help', description: 'Qisqa ko‘rsatma' },
  { command: 'weather', description: 'Toshkent ob-havo' },
  { command: 'joke', description: 'Random hazil' },
  { command: 'quote', description: 'Motivatsion iqtibos' }
]);

// Text command handlers
bot.onText(/\/start/, (msg) => startCommand(bot, msg, mainMenu));
bot.onText(/\/help/, (msg) => helpCommand(bot, msg, mainMenu));
bot.onText(/\/weather/, (msg) => weather(bot, msg.chat.id, mainMenu));
bot.onText(/\/joke/, (msg) => joke(bot, msg.chat.id, mainMenu));
bot.onText(/\/quote/, (msg) => quote(bot, msg.chat.id, mainMenu));

// Button (inline keyboard) handler
bot.on('callback_query', (query) => {
  const chatId = query.message.chat.id;
  switch (query.data) {
    case 'weather':
      weather(bot, chatId, mainMenu);
      break;
    case 'joke':
      joke(bot, chatId, mainMenu);
      break;
    case 'quote':
      quote(bot, chatId, mainMenu);
      break;
    default:
      bot.sendMessage(chatId, 'Nomaʼlum amal.', mainMenu());
  }
  bot.answerCallbackQuery(query.id).catch(() => {});
});

// Default friendly reply (ignore stickers/photos/etc.)
bot.on('message', (msg) => {
  const text = typeof msg.text === 'string' ? msg.text : '';
  if (!text.startsWith('/')) {
    bot.sendMessage(msg.chat.id, 'Hali hammasini o‘rganayapman 🤖\nQuyidagi tugmalardan foydalaning yoki /help yozing.', mainMenu());
  }
});

bot.on('polling_error', (err) => {
  const info = err?.response?.body || err.message || String(err);
  console.error('Polling error:', info);
});
