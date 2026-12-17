import { createServer } from 'node:http';

const stockUrl = process.env.STOCK_URL ?? 'http://stock:3000';

function send(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
}

export function createApp() {
    return createServer(async (req, res) => {
        const path = new URL(req.url, 'http://localhost').pathname;
        if (req.method === 'GET' && path === '/health') {
            return send(res, 200, { status: 'ok' });
        }
        const match = /^\/articles\/([A-Z0-9]+)$/.exec(path);
        if (req.method !== 'GET' || !match) {
            return send(res, 404, { error: 'introuvable' });
        }
        const code = match[1];

        try {
            const response = await fetch(stockUrl + '/stock/' + code, {
                signal: AbortSignal.timeout(1500)
            });
            if (response.status === 404) {
                return send(res, 404, { error: 'introuvable' });
            }
            if (!response.ok) throw new Error('Stock indisponible');
            const { quantity } = await response.json();
            const available = quantity > 0;
            return send(res, 200, { code, available });

        } catch {
            return send(res, 503, { error: 'stock indisponible' });
        }
    });
}