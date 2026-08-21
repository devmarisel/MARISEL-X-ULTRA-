# 🤖 MARISEL X ULTRA - Cloudflare Workers Bot

A serverless WhatsApp bot powered by Baileys and deployed on Cloudflare Workers with KV storage.

## ✨ Features

- ⚡ Serverless deployment (zero server costs)
- 🌍 Instant global distribution via Cloudflare network
- 📱 WhatsApp pairing code authentication
- 💾 KV storage for data persistence
- 🎮 Command-based message handling
- 📊 Message history logging
- 🏥 Health checks and status monitoring
- 📈 Message counting and analytics

## 📋 Prerequisites

- Node.js (v16+)
- npm
- Cloudflare account (free tier works)
- Wrangler CLI

## 🚀 Quick Setup (5 minutes)

### 1. Install Wrangler

```bash
npm install -g wrangler
```

### 2. Clone & Install

```bash
git clone https://github.com/devmarisel/MARISEL-X-ULTRA-.git
cd MARISEL-X-ULTRA-
npm install
```

### 3. Login to Cloudflare

```bash
wrangler login
```

### 4. Create KV Namespaces

```bash
wrangler kv:namespace create BOT_KV
wrangler kv:namespace create BOT_KV --preview
```

Copy the namespace IDs returned.

### 5. Configure wrangler.toml

```bash
wrangler whoami  # Get Account ID
```

Edit `wrangler.toml` with your credentials:

```toml
account_id = "YOUR_ACCOUNT_ID"

[[kv_namespaces]]
binding = "BOT_KV"
id = "YOUR_KV_ID"
preview_id = "YOUR_PREVIEW_KV_ID"
```

### 6. Deploy

```bash
npm run deploy
```

✅ Your worker URL: `https://marisel-x-ultra.devmarisel.workers.dev`

## 📱 Connect to WhatsApp

### Get Pairing Code

```bash
curl -X POST https://marisel-x-ultra.devmarisel.workers.dev/pair \
  -H "Content-Type: application/json" \
  -d '{"phone": "YOUR_PHONE_NUMBER"}'
```

### In WhatsApp

1. Open WhatsApp on your phone
2. Settings → Linked Devices
3. Link a Device
4. Enter the 6-digit code

### Test Bot

```bash
curl -X POST https://marisel-x-ultra.devmarisel.workers.dev/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "message": "!ping",
    "from": "1234567890@s.whatsapp.net"
  }'
```

Expected response: `🏓 Pong!`

## 🎮 Available Commands

| Command | Response |
|---------|----------|
| `!ping` | 🏓 Pong! |
| `!help` | Show all commands |
| `!status` | Check bot status |
| `!time` | Get current time |
| `!echo <text>` | Repeat your text |
| `!about` | Bot information |

## 🔌 API Endpoints

### Health Check

```bash
GET /health
```

Response:
```json
{
  "status": "ok",
  "service": "MARISEL X ULTRA - Cloudflare Workers",
  "version": "1.0.0"
}
```

### Get Pairing Code

```bash
POST /pair
Content-Type: application/json

{"phone": "1234567890"}
```

### Send Message

```bash
POST /webhook
Content-Type: application/json

{
  "message": "!ping",
  "from": "1234567890@s.whatsapp.net",
  "chatId": "1234567890@s.whatsapp.net"
}
```

### Get QR Status

```bash
GET /qr
```

### Get Bot Status

```bash
GET /status
```

## 🏗️ Project Structure

```
.
├── src/
│   ├── index.js              # Main router
│   └── handlers/
│       ├── health.js         # Health check
│       ├── qr.js             # QR code handling
│       ├── pair.js           # Pairing codes
│       └── messages.js       # Message processing
├── wrangler.toml             # Cloudflare config
├── package.json              # Dependencies
├── README.md                 # This file
└── .env.example              # Environment template
```

## 💻 Local Development

```bash
npm run dev
```

Visit `http://localhost:8787/health`

## 📊 Monitoring

### Check Deployments

```bash
wrangler deployments list
```

### View Analytics

https://dash.cloudflare.com → Workers → marisel-x-ultra → Analytics

### Check KV Storage

```bash
wrangler kv:key list --namespace-id YOUR_KV_ID
```

## ⚙️ Customization

### Add Custom Commands

Edit `src/handlers/messages.js` in the `processCommand()` function:

```javascript
if (msg === '!mycommand') {
  return 'My custom response!';
}
```

Redeploy:
```bash
npm run deploy
```

## 💰 Pricing

- **Cloudflare Workers**: Free tier (100k requests/day)
- **KV Storage**: Free tier (1GB read/write)
- **Total Cost**: $0/month

## 🔐 Security Tips

- Use HTTPS only
- Add webhook secret validation
- Rotate pairing codes regularly
- Monitor KV usage
- Set rate limits

## 🛠️ Troubleshooting

### Error: "Unauthorized"

```bash
wrangler login
```

### Error: "KV Namespace not found"

```bash
wrangler kv:namespace list
```

Update KV IDs in `wrangler.toml`

### Worker not updating

```bash
wrangler publish --compatibility-date 2024-01-01
```

## 📚 Resources

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Baileys GitHub](https://github.com/WhiskeySockets/Baileys)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

## 📄 License

MIT License - Feel free to use and modify!

---

**Made with ❤️ for MARISEL X ULTRA Bot**
