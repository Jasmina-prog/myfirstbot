const axios = require('axios');
module.exports = async (bot, chatId, mainMenu) => {
  try {
    const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: 41.2995, // Tashkent
        longitude: 69.2401,
        current_weather: true,
        timezone: 'auto'
      },
      timeout: 10000
    });
    const w = res.data && res.data.current_weather;
    if (!w) throw new Error('No current_weather');

    bot.sendMessage(
      chatId,
      `Toshkent: ${w.temperature}°C\nShamol: ${w.windspeed} km/soat\nVaqt: ${w.time}`,
      mainMenu()
    );
  } catch (e) {
    bot.sendMessage(chatId, 'Ob-havo maʼlumotini olishda xatolik. Keyinroq urinib ko‘ring.', mainMenu());
  }
};