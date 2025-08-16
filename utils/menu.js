module.exports = () => ({
  reply_markup: {
    inline_keyboard: [
      [{ text: 'Ob-havo 🌤', callback_data: 'weather' }],
      [{ text: 'Random hazil 😂', callback_data: 'joke' }],
      [{ text: 'Motivatsion iqtibos 💡', callback_data: 'quote' }]
    ]
  }
});