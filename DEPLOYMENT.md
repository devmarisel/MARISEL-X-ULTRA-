# 🚀 Deployment Guide - MARISEL X ULTRA

Complete step-by-step guide to deploy your bot to Cloudflare Workers.

## Phase 1: Prerequisites (2 minutes)

### Install Required Tools

```bash
# Install Wrangler CLI globally
npm install -g wrangler

# Verify installation
wrangler --version
```

## Phase 2: Cloudflare Setup (5 minutes)

### Step 1: Login to Cloudflare

```bash
wrangler login
```

This opens your browser to authenticate. Click "Authorize Wrangler" to allow CLI access.

### Step 2: Get Your Account ID

```bash
wrangler whoami
```

Copy the **Account ID** shown in output.

### Step 3: Create KV Namespaces

```bash
# Create production namespace
wrangler kv:namespace create BOT_KV

# Create preview namespace (for development)
wrangler kv:namespace create BOT_KV --preview
```

You'll see output like:
```
✓ Successfully created kv namespace with id: a1b2c3d4e5f6g7h8
```

Copy both namespace IDs.

## Phase 3: Configuration (3 minutes)

### Step 4: Update wrangler.toml

Open `wrangler.toml` and fill in your credentials:

```toml
name = "marisel-x-ultra"
type = "javascript"
account_id = "YOUR_ACCOUNT_ID_FROM_STEP_2"  # <-- Paste here
workers_dev = true
main = "src/index.js"

[[kv_namespaces]]
binding = "BOT_KV"
id = "YOUR_PRODUCTION_KV_ID"      # <-- Paste here
preview_id = "YOUR_PREVIEW_KV_ID"  # <-- Paste here
```

**Example:**
```toml
account_id = "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"

[[kv_namespaces]]
binding = "BOT_KV"
id = "xyz123abc456def789ghi"
preview_id = "preview_xyz123abc456def789"
```

## Phase 4: Local Testing (3 minutes)

### Step 5: Test Locally

```bash
npm run dev
```

You should see:
```
✓ Ready on http://localhost:8787
```

### Step 6: Test Health Endpoint

In another terminal:

```bash
curl http://localhost:8787/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "MARISEL X ULTRA - Cloudflare Workers",
  "version": "1.0.0"
}
```

Press `Ctrl+C` to stop the local server.

## Phase 5: Deploy (2 minutes)

### Step 7: Deploy to Cloudflare

```bash
npm run deploy
```

You'll see:
```
✓ Successfully published your Worker to marisel-x-ultra.devmarisel.workers.dev
```

**Your bot URL**: `https://marisel-x-ultra.devmarisel.workers.dev`

## Phase 6: Test Deployment (5 minutes)

### Step 8: Test Health Endpoint

```bash
curl https://marisel-x-ultra.devmarisel.workers.dev/health
```

Should return the same JSON as local test.

### Step 9: Test Pairing

```bash
curl -X POST https://marisel-x-ultra.devmarisel.workers.dev/pair \
  -H "Content-Type: application/json" \
  -d '{"phone": "1234567890"}'
```

Expected response:
```json
{
  "success": true,
  "pairingCode": "123456",
  "phone": "1234567890",
  "expiresIn": "10 minutes",
  "instructions": [
    "1. Open WhatsApp on your phone",
    "2. Go to Settings > Linked Devices",
    "3. Tap Link a Device",
    "4. Enter this code: 123456"
  ]
}
```

### Step 10: Test Message Processing

```bash
curl -X POST https://marisel-x-ultra.devmarisel.workers.dev/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "message": "!ping",
    "from": "1234567890@s.whatsapp.net",
    "chatId": "1234567890@s.whatsapp.net"
  }'
```

Expected response:
```json
{
  "success": true,
  "messageId": "msg_1234567890_abc123",
  "from": "1234567890@s.whatsapp.net",
  "originalMessage": "!ping",
  "botResponse": "🏓 Pong!",
  "timestamp": "2026-08-21T01:30:00.000Z"
}
```

### Step 11: Test Bot Status

```bash
curl https://marisel-x-ultra.devmarisel.workers.dev/status
```

Expected response:
```json
{
  "status": "disconnected",
  "timestamp": "2026-08-21T01:30:00.000Z"
}
```

## Phase 7: WhatsApp Connection (10 minutes)

### Step 12: Generate Pairing Code

```bash
curl -X POST https://marisel-x-ultra.devmarisel.workers.dev/pair \
  -H "Content-Type: application/json" \
  -d '{"phone": "YOUR_ACTUAL_PHONE_NUMBER"}'
```

Note the **pairingCode** returned.

### Step 13: Pair with WhatsApp

1. Open **WhatsApp** on your phone
2. Go to **Settings** → **Linked Devices**
3. Tap **Link a Device**
4. Enter the 6-digit pairing code
5. Wait for verification

### Step 14: Verify Connection

```bash
curl https://marisel-x-ultra.devmarisel.workers.dev/status
```

Should show: `"status": "connected"`

## Phase 8: Advanced Usage (Optional)

### Add Custom Commands

Edit `src/handlers/messages.js`:

```javascript
function processCommand(message) {
  const msg = message.trim().toLowerCase();

  // Your new command
  if (msg === '!hello') {
    return '👋 Hello there!';
  }

  // ... rest of commands
}
```

Redeploy:
```bash
npm run deploy
```

### Monitor Analytics

Go to: https://dash.cloudflare.com
- Click **Workers**
- Select **marisel-x-ultra**
- View **Analytics & Logs**

### Check KV Storage

```bash
wrangler kv:key list --namespace-id YOUR_KV_ID
```

### Clear KV Storage

```bash
wrangler kv:key delete --namespace-id YOUR_KV_ID --key message_count
```

## Common Issues & Fixes

### "Error: Unauthorized"

```bash
wrangler logout
wrangler login
```

### "KV namespace not found"

Verify your namespace IDs:
```bash
wrangler kv:namespace list
```

Update `wrangler.toml` with correct IDs.

### "Worker timed out"

Cloudflare Workers have 30-second timeout. Ensure your handlers respond quickly.

### "Service unavailable"

Wait a few seconds and try again. Deployments take ~30 seconds to propagate globally.

## Rollback to Previous Version

```bash
wrangler rollback
```

## View Deployment History

```bash
wrangler deployments list
```

## Uninstall Worker

```bash
wrangler delete
```

## Final Checklist ✅

- [ ] Installed Wrangler CLI
- [ ] Logged in to Cloudflare
- [ ] Created KV namespaces
- [ ] Updated `wrangler.toml` with credentials
- [ ] Tested locally
- [ ] Deployed to Cloudflare
- [ ] Tested all endpoints
- [ ] Paired with WhatsApp
- [ ] Verified connection status

## Support & Resources

- **Cloudflare Docs**: https://developers.cloudflare.com/workers/
- **Wrangler CLI**: https://developers.cloudflare.com/workers/wrangler/
- **GitHub Issues**: https://github.com/devmarisel/MARISEL-X-ULTRA-/issues

---

**Congratulations! Your bot is now live! 🎉**
