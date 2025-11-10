const { Telegraf } = require('telegraf');
const { createClient } = require('@supabase/supabase-js');

// НАСТРОЙКИ С ВАШИМИ ДАННЫМИ
const BOT_TOKEN = process.env.BOT_TOKEN || '7650491145:AAGRTED3DFunMJrNucAFy31OYRxNiBT7Kjs';
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://igglymqlnbkcgugzpavl.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnZ2x5bXFsbmJrY2d1Z3pwYXZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3OTY4MDgsImV4cCI6MjA3ODM3MjgwOH0.Q5Pvosj6MHtSjnn95FnENLkt94Tv1274xkY2x-CkyU4';

// Инициализация
const bot = new Telegraf(BOT_TOKEN);
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('🟡 Pulse of Football Bot запускается...');

// Обработчик команды /start
bot.start(async (ctx) => {
  const user = ctx.from;
  
  try {
    // Сохраняем пользователя в базу данных
    const { data, error } = await supabase
      .from('users')
      .upsert({
        user_id: user.id,
        username: user.username,
        full_name: `${user.first_name} ${user.last_name || ''}`.trim(),
        is_premium: false,
        created_at: new Date().toISOString()
      })
      .select();

    if (error) {
      console.error('Ошибка сохранения пользователя:', error);
      return ctx.reply('❌ Произошла ошибка при регистрации. Попробуйте позже.');
    }

    // Приветственное сообщение
    await ctx.reply(
      `⚡️ Добро пожаловать в Pulse of Football! ⚡️\n\n` +
      `Я твой AI-аналитик в мире футбола:\n` +
      `✅ Мгновенные голы и результаты\n` +
      `📊 Актуальные таблицы чемпионатов\n` +
      `🧠 Умные прогнозы на основе статистики\n\n` +
      `Используй команды:\n` +
      `/help - список команд\n` +
      `/subscribe - премиум подписка\n\n` +
      `Канал с новостями: @pulse_of_football_news`
    );

    console.log(`✅ Новый пользователь: ${user.username} (${user.id})`);

  } catch (error) {
    console.error('Ошибка:', error);
    ctx.reply('❌ Произошла непредвиденная ошибка.');
  }
});

// Обработчик команды /help
bot.help((ctx) => {
  ctx.reply(
    `📋 Доступные команды:\n\n` +
    `/start - начать работу\n` +
    `/subscribe - премиум подписка\n` +
    `/stats - статистика команды (скоро)\n` +
    `/predict - прогноз на матч (премиум)\n\n` +
    `Наш канал: @pulse_of_football_news`
  );
});

// Обработчик команды /stats
bot.command('stats', (ctx) => {
  ctx.reply('📊 Функция статистики скоро будет доступна! Следи за обновлениями.');
});

// Обработчик команды /predict
bot.command('predict', (ctx) => {
  ctx.reply('🧠 Прогнозы на матчи доступны по премиум подписке! Используй /subscribe');
});

// Обработчик команды /subscribe
bot.command('subscribe', (ctx) => {
  ctx.reply(
    `💎 Премиум подписка Pulse of Football Pro:\n\n` +
    `• Умные прогнозы на матчи\n` +
    `• Детальная статистика\n` +
    `• Персональные уведомления\n` +
    `• Эксклюзивная аналитика\n\n` +
    `💰 Стоимость: 149 руб/мес\n\n` +
    `⚡️ Скоро будет доступна оплата!`
  );
});

// Запуск бота
bot.launch().then(() => {
  console.log('🚀 Бот Pulse of Football УСПЕШНО ЗАПУЩЕН!');
  console.log('📱 Проверяйте: @pulse_football_pro_bot');
});

// Корректное завершение работы
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));