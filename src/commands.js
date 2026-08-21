import { logger } from './logger.js';

const prefix = process.env.BOT_PREFIX || '!';

export const commands = {};

// Register built-in commands
commands['ping'] = {
  description: 'Check if bot is alive',
  handler: async (msg, sender) => {
    return '🏓 Pong!';
  },
};

commands['help'] = {
  description: 'Show all available commands',
  handler: async (msg, sender) => {
    let helpText = `📋 *Available Commands:*\n\n`;
    for (const [cmd, info] of Object.entries(commands)) {
      helpText += `${prefix}${cmd} - ${info.description}\n`;
    }
    return helpText;
  },
};

commands['status'] = {
  description: 'Get bot status',
  handler: async (msg, sender) => {
    return `✅ Bot is online and running!\n🤖 Bot: ${process.env.BOT_NAME}\n⏱️ Uptime: ${formatUptime(process.uptime())}`;
  },
};

commands['time'] = {
  description: 'Get current time',
  handler: async (msg, sender) => {
    return `⏰ Current time: ${new Date().toLocaleString()}`;
  },
};

commands['echo'] = {
  description: 'Repeat your message',
  handler: async (msg, sender) => {
    const text = msg.substring(prefix.length + 4).trim();
    if (!text) return '🔊 Echo: (nothing to repeat)';
    return `🔊 Echo: ${text}`;
  },
};

commands['about'] = {
  description: 'Bot information',
  handler: async (msg, sender) => {
    return `🤖 *${process.env.BOT_NAME}*\n\nPowered by: Baileys\nDeployed on: Pterodactyl Panel\nStatus: ✅ Online\n\nType ${prefix}help for commands`;
  },
};

commands['uptime'] = {
  description: 'Bot uptime',
  handler: async (msg, sender) => {
    return `⏱️ Bot Uptime: ${formatUptime(process.uptime())}`;
  },
};

export async function processCommand(message, sender) {
  const text = message.body.trim();

  // Check if message starts with prefix
  if (!text.startsWith(prefix)) {
    return null;
  }

  // Extract command
  const parts = text.substring(prefix.length).split(' ');
  const cmd = parts[0].toLowerCase();

  // Find command handler
  const command = commands[cmd];
  if (!command) {
    return `❓ Unknown command: ${prefix}${cmd}\nType ${prefix}help for available commands`;
  }

  try {
    const response = await command.handler(text, sender);
    return response;
  } catch (error) {
    logger.error({ error }, `Error executing command: ${cmd}`);
    return `❌ Error executing command. Please try again.`;
  }
}

function formatUptime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hours}h ${minutes}m ${secs}s`;
}
