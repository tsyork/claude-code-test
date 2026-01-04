# Matrix Terminal

A Matrix-themed AI chat terminal that connects to n8n workflows via a secure serverless proxy.

![Matrix Terminal](https://img.shields.io/badge/status-live-brightgreen) ![Vercel](https://img.shields.io/badge/deployed-Vercel-black) ![License](https://img.shields.io/badge/license-MIT-blue)

## Demo

**Live:** [https://claude-code-test-tan.vercel.app](https://claude-code-test-tan.vercel.app)

## Features

- **Matrix Rain Animation** - Authentic Matrix-style falling character animation as background
- **AI Chat Interface** - Terminal-style chat interface for interacting with AI
- **n8n Integration** - Connects to n8n workflows for flexible AI backend configuration
- **Secure Proxy** - Webhook URLs are hidden server-side via Vercel serverless functions
- **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Backend:** Vercel Serverless Functions (Node.js)
- **AI Workflow:** n8n (self-hosted or cloud)
- **Deployment:** Vercel

## Project Structure

```
├── api/
│   └── chat.js          # Serverless proxy for n8n webhook
├── index.html           # Main HTML page
├── script.js            # Frontend JavaScript (Matrix animation + chat)
├── styles.css           # Matrix-themed styling
├── vercel.json          # Vercel configuration
└── .gitignore           # Git ignore rules
```

## Setup

### Prerequisites

- Node.js 18+ (for local development with Vercel CLI)
- An n8n workflow with a webhook trigger

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tsyork/claude-code-test.git
   cd claude-code-test
   ```

2. **Create environment file:**
   ```bash
   echo "N8N_WEBHOOK_URL=your-n8n-webhook-url" > .env.local
   ```

3. **Run with Vercel CLI:**
   ```bash
   npx vercel dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Simple Local Testing (without proxy)

For quick testing without the serverless function:

```bash
python3 -m http.server 8000
```

Note: This bypasses the proxy, so you'd need to temporarily hardcode the webhook URL in `script.js`.

## Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Add environment variable in Vercel Dashboard:**
   - Go to Project Settings > Environment Variables
   - Add `N8N_WEBHOOK_URL` with your n8n webhook URL
   - Redeploy for changes to take effect

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `N8N_WEBHOOK_URL` | Full URL to your n8n webhook endpoint | Yes |

## n8n Workflow Setup

Your n8n workflow should:

1. Start with a **Webhook** trigger node
2. Process the `message` query parameter
3. Return a JSON response in one of these formats:
   ```json
   {"text": "Your response here"}
   ```
   or
   ```json
   [{"text": "Your response here"}]
   ```

## Security

- The n8n webhook URL is stored as a server-side environment variable
- Frontend code only calls `/api/chat` - the actual webhook URL is never exposed
- All requests to n8n are proxied through Vercel's serverless functions

## License

MIT License - feel free to use this project for your own purposes.

## Author

Built by [@tsyork](https://github.com/tsyork)

---

*"Unfortunately, no one can be told what the Matrix is. You have to see it for yourself."*
