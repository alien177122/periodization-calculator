require('dotenv').config();
const { Telegraf } = require('telegraf');

const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL;

if (!token) {
  console.error('BOT_TOKEN (or TELEGRAM_BOT_TOKEN) is required');
  process.exit(1);
}
if (!webAppUrl) {
  console.error('WEBAPP_URL is required (https URL of the Mini App)');
  process.exit(1);
}

const bot = new Telegraf(token);

bot.start((ctx) => {
  ctx.reply('Тренировочный калькулятор. Открой приложение:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Открыть калькулятор', web_app: { url: webAppUrl } }],
      ],
    },
  });
});

bot.command('app', (ctx) => {
  ctx.reply('Открыть приложение:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Открыть калькулятор', web_app: { url: webAppUrl } }],
      ],
    },
  });
});

bot.launch().then(() => {
  console.log('Bot started. WebApp URL:', webAppUrl);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));