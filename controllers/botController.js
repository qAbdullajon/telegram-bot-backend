const { getUserQueries, hasActiveSubscription, incrementUserQueries, activateSubscription } = require('../models/userModel');
const { handleSearch } = require('./searchController');

function initializeBotHandlers(bot) {
    // Bot komandalari
    bot.onText(/\/start/, (msg) => {
        const chatId = msg.chat.id;
        const welcomeMessage = `Assalomu alaykum! Bu bot orqali siz hujjatlardan ma'lumot qidirishingiz mumkin.\n\nSizda 3 ta bepul so'rov mavjud. So'rovlar tugagach, to'lov qilishingiz kerak bo'ladi.`;

        bot.sendMessage(chatId, welcomeMessage, {
            reply_markup: {
                keyboard: [
                    ['🔍 Qidirish'],
                    ['💳 To\'lov qilish', '📊 Mening statistikam']
                ],
                resize_keyboard: true
            }
        });
    });

    bot.onText(/🔍 Qidirish/, async (msg) => {
        const chatId = msg.chat.id;

        // Foydalanuvchining so'rovlar sonini tekshirish
        const queries = getUserQueries(chatId);

        if (queries >= 3 && !hasActiveSubscription(chatId)) {
            bot.sendMessage(chatId, `Sizning bepul so'rovlaringiz tugadi. To'lov qilish uchun "💳 To'lov qilish" tugmasini bosing.`);
            return;
        }

        bot.sendMessage(chatId, 'Qidirmoqchi bo\'lgan so\'zingizni yuboring:');
        bot.once('message', async (queryMsg) => {
            if (queryMsg.text && !queryMsg.text.startsWith('/')) {
                await handleSearch(chatId, queryMsg.text, bot); // bot obyektini uzatish
                // So'rovlar sonini yangilash
                incrementUserQueries(chatId);
            }
        });
    });

    // To'lov qismi
    bot.onText(/💳 To'lov qilish/, (msg) => {
        const chatId = msg.chat.id;

        // Demo uchun to'lov qilish imitasiya qilinadi
        bot.sendMessage(chatId, 'To\'lov qilish uchun quyidagi ma\'lumotlardan foydalaning:\n\n' +
            'Karta raqami: 8600 1234 5678 9012\n' +
            'Summa: 50,000 so\'m\n\n' +
            'To\'lov qilganingizdan so\'ng, /activate komandasini yuboring.');
    });

    // Faollashtirish komandasi
    bot.onText(/\/activate/, (msg) => {
        const chatId = msg.chat.id;
        activateSubscription(chatId, 30);
        bot.sendMessage(chatId, 'Obunangiz muvaffaqiyatli faollashtirildi! Endi cheklovlarsiz qidirish imkoniyatiga egasiz.');
    });

    // Statistika ko'rsatish
    bot.onText(/📊 Mening statistikam/, (msg) => {
        const chatId = msg.chat.id;
        const queries = getUserQueries(chatId);
        const hasSubscription = hasActiveSubscription(chatId);

        let message = `Sizning statistikangiz:\n\n` +
            `So'rovlar soni: ${queries}/${hasSubscription ? '∞' : '3'}\n` +
            `Obuna holati: ${hasSubscription ? 'Faol (30 kun)' : 'Faol emas'}\n\n`;

        if (queries >= 3 && !hasSubscription) {
            message += `Cheksiz qidirish uchun obuna sotib oling.`;
        }

        bot.sendMessage(chatId, message);
    });
}

module.exports = {
    initializeBotHandlers
};