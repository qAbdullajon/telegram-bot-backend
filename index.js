const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const cron = require('node-cron');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import configurations and controllers
const client = require('./config/opensearch');
const { initializeBotHandlers } = require('./controllers/botController');
const apiRoutes = require('./routes/api');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRoutes);

// Initialize Telegram Bot
const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });
initializeBotHandlers(bot);

// Cron job for sending broadcast images
cron.schedule('0 9 * * *', () => {
    // This would be implemented in the botController
    console.log('Daily broadcast task scheduled for 9:00 AM');
});

// Start server
app.listen(PORT, async () => {
    console.log(`Server ${PORT}-portda ishga tushdi`);
    try {
        // Initialize OpenSearch index
        const { createIndex } = require('./models/documentModel');
        await createIndex(client);
    } catch (error) {
        console.error('Error initializing OpenSearch index:', error);
    }
});

module.exports = app;