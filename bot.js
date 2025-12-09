
const { Telegraf } = require('telegraf');

// Railway автоматически подхватит эти переменные окружения
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL;

if (!BOT_TOKEN) {
  console.error("ERROR: BOT_TOKEN is not set");
  process.exit(1);
}

if (!WEB_APP_URL) {
  console.error("ERROR: WEB_APP_URL is not set");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// Команда /start
bot.start((ctx) => {
  return ctx.reply(
    'Здравствуйте! Нажмите кнопку ниже, чтобы открыть калькулятор душевой 👇',
    {
      reply_markup: {
        keyboard: [
          [
            {
              text: '🧮 Рассчитать душевую',
              web_app: { url: WEB_APP_URL }
            }
          ]
        ],
        resize_keyboard: true
      }
    }
  );
});

// Дополнительная команда /calc
bot.command("calc", (ctx) => {
  return ctx.reply("Открыть калькулятор:", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Открыть WebApp", web_app: { url: WEB_APP_URL } }]
      ]
    }
  });
});

// Ответ на любые текстовые сообщения
bot.on("text", (ctx) => {
  ctx.reply("Чтобы запустить калькулятор — нажмите кнопку ниже или используйте команду /calc.", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Открыть WebApp", web_app: { url: WEB_APP_URL } }]
      ]
    }
  });
});

// Запуск бота
bot.launch()
  .then(() => console.log("Bot started on Railway"))
  .catch(err => console.error("Bot launch error:", err));

// Корректная остановка
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
