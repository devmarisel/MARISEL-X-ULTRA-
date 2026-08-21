import 'dotenv/config';
import express from 'express';
import { createBaileyBot } from './bot.js';
import { getStats } from './handlers.js';
import { logger } from './logger.js';

const app = express();
const PORT = process.env.PORT || 3000;

let bot = null;

// Health check endpoint
app.get('/health', (req, res) => {
  if (bot) {
    res.json({
      status: 'ok',
      message: 'Bot is running',
      timestamp: new Date().toISOString(),
      stats: getStats(),
    });
  } else {
    res.status(503).json({
      status: 'initializing',
      message: 'Bot is starting up',
      timestamp: new Date().toISOString(),
    });
  }
});

// Stats endpoint
app.get('/stats', (req, res) => {
  if (!bot) {
    return res.status(503).json({ error: 'Bot not ready' });
  }
  res.json({
    ...getStats(),
    botName: process.env.BOT_NAME,
    prefix: process.env.BOT_PREFIX,
  });
});

// Start server
app.listen(PORT, () => {
  logger.info(`🌐 Health check server running on port ${PORT}`);
});

// Start bot
async function startBot() {
  try {
    logger.info('🤖 Starting MARISEL X ULTRA Bot...');
    logger.info(`📝 Bot Name: ${process.env.BOT_NAME}`);
    logger.info(`⌨️  Command Prefix: ${process.env.BOT_PREFIX}`);
    logger.info(`📂 Session Dir: ${process.env.SESSION_DIR}`);

    bot = await createBaileyBot();
    logger.info('✅ Bot initialized successfully!');
  } catch (error) {
    logger.error({ error }, '❌ Failed to start bot');
    setTimeout(startBot, 5000); // Retry after 5 seconds
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('🛑 Shutting down bot...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('🛑 Received termination signal');
  process.exit(0);
});

// Start the bot
startBot();
