const pickRandom = require('../utils/pickRandom');
const quotes = [
  'Kichik odimlar katta natijaga olib boradi. — Unknown',
  'Har kuni 1% yaxshiroq bo‘lishga harakat qil. — James Clear',
  'Muvaffaqiyat — kichik harakatlar yig‘indisi. — Robert Collier',
  'Done is better than perfect. — Sheryl Sandberg'
];
module.exports = (bot, chatId, mainMenu) => {
  bot.sendMessage(chatId, pickRandom(quotes), mainMenu());
};