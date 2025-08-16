module.exports = (bot, msg, mainMenu) => {
  const name = (msg.from && msg.from.first_name) ? msg.from.first_name : 'do‘st';
  bot.sendMessage(
    msg.chat.id,
    `Salom, ${name}!\n\nMen *MY FIRST BOT EVER* — interaktiv yordamchingiz.\nTugmalardan birini tanlang yoki /help yozing.`,
    Object.assign({ parse_mode: 'Markdown' }, mainMenu())
  );
};