export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { message } = req.query;
    if (!message) {
        return res.status(400).json({ error: 'Message parameter is required' });
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
        return res.status(500).json({ error: 'Server configuration error' });
    }

    try {
        const response = await fetch(`${webhookUrl}?message=${encodeURIComponent(message)}`);
        if (!response.ok) throw new Error(`Status: ${response.status}`);
        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        console.error('Proxy error:', error);
        return res.status(500).json({ error: 'Failed to process request' });
    }
}
