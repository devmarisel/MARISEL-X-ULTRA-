import makeWASocket, { DisconnectReason, useMultiFileAuthState } from '@whiskeysockets/baileys';
import { logger } from './logger.js';
import { setupMessageHandlers } from './handlers.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SESSION_DIR = process.env.SESSION_DIR || path.join(__dirname, '..', 'data');

export async function createBaileyBot() {
  const { state, saveCreds } = await useMultiFileAuthState(SESSION_DIR);

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true,
    logger,
    browser: ['MARISEL X ULTRA', 'Safari', '2.0.0'],
    syncFullHistory: true,
    shouldSyncHistoryMessage: () => true,
    retryRequestDelayMs: 10_000,
    maxMsToWaitForConnection: 60_000,
  });

  // Handle credentials update
  sock.ev.on('creds.update', saveCreds);

  // Handle connection updates
  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      logger.info('📱 QR Code generated. Scan with WhatsApp!');
    }

    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      logger.warn(
        { shouldReconnect, statusCode: lastDisconnect?.error?.output?.statusCode },
        '⚠️ Connection closed'
      );

      if (shouldReconnect && process.env.AUTO_RECONNECT !== 'false') {
        logger.info('🔄 Attempting to reconnect...');
        setTimeout(() => createBaileyBot(), 3000);
      }
    } else if (connection === 'open') {
      logger.info('✅ Bot connected and ready!');
    }
  });

  // Setup message handlers
  await setupMessageHandlers(sock);

  return sock;
}
