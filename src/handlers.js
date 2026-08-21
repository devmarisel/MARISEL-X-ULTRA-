import { logger } from './logger.js';
import { processCommand } from './commands.js';

let messageCount = 0;
let startTime = Date.now();

export async function setupMessageHandlers(sock) {
  // Listen to messages
  sock.ev.on('messages.upsert', async (m) => {
    const msg = m.messages[0];

    // Ignore if message is from bot or status updates
    if (msg.key.fromMe || msg.key.remoteJid === 'status@broadcast') return;

    const sender = msg.key.remoteJid;
    const senderName = m.pushName || 'Unknown';
    const messageText = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
    const isGroup = sender.endsWith('@g.us');

    messageCount++;

    logger.info(
      { sender, senderName, messageText, isGroup },
      `📨 Message from ${isGroup ? 'group' : 'user'}: ${senderName}`
    );

    // Process command
    const response = await processCommand(msg, sender);

    if (response) {
      try {
        await sock.sendMessage(sender, { text: response });
        logger.info({ sender, response }, '✅ Response sent');
      } catch (error) {
        logger.error({ error, sender }, '❌ Failed to send message');
      }
    }
  });

  // Connection updates
  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === 'close') {
      const reason = lastDisconnect?.error?.output?.statusCode;
      if (reason === 401) {
        logger.warn('🔐 Session invalidated. Please rescan QR code.');
      } else if (reason !== 1000) {
        logger.error({ reason }, '❌ Connection closed unexpectedly');
      }
    } else if (connection === 'connecting') {
      logger.info('🔄 Connecting to WhatsApp...');
    } else if (connection === 'open') {
      logger.info('✅ Connected to WhatsApp!');
    }
  });

  // Presence updates
  sock.ev.on('presence.update', (update) => {
    const { from, presences } = update;
    const presence = presences[from];
    if (process.env.LOG_LEVEL === 'debug') {
      logger.debug({ from, presence }, 'Presence update');
    }
  });

  logger.info('📊 Message handlers registered');
}

export function getStats() {
  const uptime = Date.now() - startTime;
  return {
    messagesProcessed: messageCount,
    uptime: Math.floor(uptime / 1000),
    started: new Date(startTime).toISOString(),
  };
}
