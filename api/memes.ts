import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const category = (req.query.category as string) || 'classic+meme';
    const offset = Math.floor(Math.random() * 100);
    const API_KEY = process.env.API_KEY;

    if (!API_KEY) {
        console.error('[api/memes] API_KEY environment variable is not set');
        return res.status(500).json({ error: 'API_KEY not configured on server' });
    }

    const url = `https://api.giphy.com/v1/gifs/search?q=${encodeURIComponent(category)}&api_key=${API_KEY}&limit=20&offset=${offset}&rating=g`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            const text = await response.text();
            console.error(`[api/memes] Giphy responded with ${response.status}:`, text);
            return res.status(response.status).json({ error: `Giphy error: ${response.status}` });
        }

        const data = await response.json();
        res.setHeader('Cache-Control', 's-maxage=60');
        res.json(data);
    } catch (error) {
        console.error('[api/memes] Fetch failed:', error);
        res.status(500).json({ error: 'Failed to reach Giphy API' });
    }
}
