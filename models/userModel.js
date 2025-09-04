// Foydalanuvchilar va so'rovlar sonini saqlash (haqiqiy loyihada DB ishlatishingiz kerak)
const userQueries = new Map();
const userSubscriptions = new Map();

// Foydalanuvchi so'rovlarini boshqarish
function getUserQueries(chatId) {
    return userQueries.get(chatId) || 0;
}

function incrementUserQueries(chatId) {
    const currentQueries = getUserQueries(chatId);
    userQueries.set(chatId, currentQueries + 1);
}

function hasActiveSubscription(chatId) {
    const subscription = userSubscriptions.get(chatId);
    if (!subscription) return false;

    // Obuna muddati tugaganligini tekshirish
    return subscription.expiryDate > new Date();
}

function activateSubscription(chatId, days) {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + days);

    userSubscriptions.set(chatId, {
        activatedDate: new Date(),
        expiryDate: expiryDate
    });

    // Obuna aktivlashtirilganda so'rovlar sonini nolga tushirish
    userQueries.set(chatId, 0);
}

module.exports = {
    getUserQueries,
    incrementUserQueries,
    hasActiveSubscription,
    activateSubscription
};