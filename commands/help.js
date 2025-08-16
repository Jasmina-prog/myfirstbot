module.exports = (bot, msg, mainMenu) => {
  bot.sendMessage(
    msg.chat.id,
    [
      'Mavjud buyruqlar:',
      '/start — menyu',
      '/help — yordam',
      '/weather — ob-havo',
      '/joke — hazil',
      '/quote — iqtibos',
      '',
      '👉 Pastdagi tugmalardan ham foydalanishingiz mumkin.'
    ].join('\n'),
    mainMenu()
  );
};