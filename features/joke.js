const axiosJoke = require('axios');
module.exports = async (bot, chatId, mainMenu) => {
  try {
    const res = await axiosJoke.get('https://official-joke-api.appspot.com/random_joke', { timeout: 10000 });
    const joke = res.data;
    if (!joke || !joke.setup) throw new Error('No joke');
    bot.sendMessage(chatId, `${joke.setup}\n\n${joke.punchline}`, mainMenu());
  } catch (e) {
    bot.sendMessage(chatId, 'Hazil topishda xatolik.', mainMenu());
  }
};