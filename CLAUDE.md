# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Matrix Terminal is a Matrix-themed AI chat interface that connects to n8n workflows. It features a canvas-based Matrix rain animation and a terminal-style chat UI. The app is deployed on Vercel with a serverless proxy to keep the n8n webhook URL secure.

**Live URL:** https://claude-code-test-tan.vercel.app

## Build & Development Commands

```bash
# Local development with Vercel CLI (recommended)
npx vercel dev

# Simple static server (bypasses serverless proxy)
python3 -m http.server 8000

# Deploy to Vercel
npx vercel --prod

# View environment variables
npx vercel env ls

# Pull environment variables locally
npx vercel env pull
```

## Architecture Notes

### Frontend (Static Files)
- `index.html` - Main page structure with terminal container
- `script.js` - Two main components:
  - Matrix rain animation (canvas-based, lines 1-50)
  - Chat functionality (lines 52-140)
- `styles.css` - Matrix-themed dark styling with cyan/blue accents

### Backend (Serverless)
- `api/chat.js` - Vercel serverless function that proxies requests to n8n
  - Receives GET requests with `message` query parameter
  - Forwards to n8n webhook URL (from `N8N_WEBHOOK_URL` env var)
  - Returns n8n response to frontend

### Data Flow
```
User Input → /api/chat?message=X → Vercel Serverless → n8n Webhook → AI Response
```

### Response Format
The n8n workflow should return JSON in one of these formats:
```json
{"text": "response"}
// or
[{"text": "response"}]
```

## Key Files

| File | Purpose |
|------|---------|
| `script.js` | Frontend logic - Matrix animation + chat |
| `api/chat.js` | Serverless proxy for n8n webhook |
| `vercel.json` | Vercel deployment configuration |
| `.env.local` | Local environment variables (not in git) |

## Environment Variables

- `N8N_WEBHOOK_URL` - The n8n webhook endpoint URL (required for chat to work)

## Important Patterns

1. **Security:** Never hardcode the webhook URL in frontend code. Always use the `/api/chat` proxy.

2. **Response Parsing:** The `getResponse()` function in `script.js` handles multiple response formats from n8n.

3. **Error Handling:** Connection errors display a user-friendly message in the chat interface.
