# MARISEL X ULTRA - Pterodactyl Bot 🤖

A professional WhatsApp bot using Baileys, optimized for Pterodactyl Panel deployment.

## ✨ Features

- 🤖 Full WhatsApp automation with Baileys
- 🎮 Command-based message handling
- 📊 Message logging and analytics
- 🔐 Secure session storage
- 🐳 Docker ready for Pterodactyl
- ⚡ Auto-reconnect on disconnect
- 💾 Persistent storage between restarts
- 🎯 Group & private chat support

## 📋 Prerequisites

- **Pterodactyl Panel** with Docker support
- **Node.js 18+** (handled by Docker)
- **1GB+ RAM** recommended
- **Stable internet connection**

## 🚀 Pterodactyl Installation

### Step 1: Create Server

1. Go to **Pterodactyl Panel**
2. Click **Create New Server**
3. Select **Node.js** as the egg/image
4. Choose your resource allocation (1GB RAM minimum)
5. Click **Create Server**

### Step 2: Upload Files

1. Click **File Manager**
2. Upload these files:
   - `package.json`
   - `src/` folder (all files)
   - `.env.example` → rename to `.env`
   - `Dockerfile`
   - `docker-compose.yml` (optional)

### Step 3: Configure Environment

1. Click **Settings** → **Startup**
2. Add startup command:
   ```bash
   npm install && npm start
   ```

3. Set environment variables in **Startup** section:
   - `BOT_PREFIX` = `!`
   - `BOT_NAME` = `MARISEL X ULTRA`
   - `LOG_LEVEL` = `info`

### Step 4: Start Server

1. Go to **Console**
2. Click **Start**
3. Wait for startup message:
   ```
   ✅ Bot is ready! Waiting for messages...
   ```

## 📱 WhatsApp Pairing

### Via Console

1. Server starts → Look for **QR Code** in console
2. Open **WhatsApp** on your phone
3. Go to **Settings** → **Linked Devices**
4. Tap **Link a Device**
5. Scan the QR code

### Pairing Code Method

If QR doesn't show, get pairing code from console:
```
📱 Pairing Code: 123-456-789
```

Enter this in WhatsApp's "Link a Device" screen.

## 🎮 Available Commands

| Command | Response | Example |
|---------|----------|----------|
| `!ping` | Responds with pong | `!ping` |
| `!help` | Shows all commands | `!help` |
| `!status` | Bot status | `!status` |
| `!time` | Current time | `!time` |
| `!echo <text>` | Repeats text | `!echo Hello World` |
| `!about` | Bot info | `!about` |
| `!uptime` | Bot uptime | `!uptime` |

## 📂 Project Structure

```
MARI SEL-X-ULTRA-/
├── src/
│   ├── index.js              # Main entry point
│   ├── bot.js                # Baileys bot setup
│   ├── handlers.js           # Message handlers
│   ├── commands.js           # Command processor
│   └── logger.js             # Logging setup
├── data/                     # Session storage (auto-created)
├── Dockerfile                # Docker config
├── docker-compose.yml        # Docker compose
├── package.json              # Dependencies
├── .env.example              # Environment template
├── README.md                 # This file
└── LICENSE                   # MIT License
```

## ⚙️ Environment Variables

Create `.env` file:

```bash
# Bot Configuration
BOT_NAME=MARISEL X ULTRA
BOT_PREFIX=!
LOG_LEVEL=info

# Port (for health checks)
PORT=3000

# Session Storage
SESSION_DIR=/home/container/data

# Feature Flags
AUTO_RECONNECT=true
READ_MESSAGES=true
ANTI_SPAM=false
```

## 🔧 Customization

### Add Custom Commands

Edit `src/commands.js`:

```javascript
commands['!mycommand'] = {
  description: 'My custom command',
  handler: async (msg, sender) => {
    return 'My response!';
  }
};
```

Redeploy:
1. Click **Restart** in Pterodactyl

### Modify Message Handlers

Edit `src/handlers.js` to customize:
- Private message responses
- Group message handling
- Media handling
- Typing indicators

## 📊 Monitoring

### View Logs

1. Go to **Console**
2. Watch real-time logs
3. Search for errors: `error`, `ERROR`

### Bot Status

Check in Pterodactyl console:
```
✅ Bot connected to WhatsApp
📊 Messages processed: 123
⏱️ Uptime: 2h 34m 12s
```

## 🐛 Troubleshooting

### Bot won't start

```bash
# Check logs in console
# Look for startup errors
# Restart: Click Restart button
```

### QR code not showing

1. Check console for "Generating QR..."
2. Wait 5-10 seconds
3. If still no QR, restart bot

### Bot disconnects

1. Check internet connection
2. Restart from Pterodactyl panel
3. Ensure `AUTO_RECONNECT=true` in `.env`

### Messages not responding

1. Verify WhatsApp is paired (check console)
2. Check command syntax: `!command`
3. View logs for errors

## 💾 Backup Session

Before deleting server:

1. Go to **File Manager**
2. Download `data/` folder
3. Keep it safe for restore

## 🔐 Security Tips

- ⚠️ Never share QR code screenshot
- 🔒 Keep session data private
- 🚫 Don't expose `.env` file
- 🛡️ Use strong bot prefix
- 📱 Only link one WhatsApp account

## 📦 Updates

To update bot:

1. Backup `data/` folder
2. Replace code files
3. Click **Restart**
4. Check console for success

## 🆘 Support

- **GitHub**: https://github.com/devmarisel/MARISEL-X-ULTRA-
- **Baileys**: https://github.com/WhiskeySockets/Baileys
- **Pterodactyl**: https://pterodactyl.io

## 📄 License

MIT License - Free to use and modify

---

**Made with ❤️ for MARISEL X ULTRA Bot**
