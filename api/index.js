import { Telegraf } from 'telegraf';

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('CashUp — cash to the moon! 🚀', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Играть', web_app: { url: 'https://cashup.vercel.app' } }]
      ]
    }
  });
});

export default async function handler(req, res) {
  try {
    await bot.handleUpdate(req.body);
  } finally {
    res.status(200).end();
  }
}