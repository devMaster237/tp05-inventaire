import { createServer } from 'node:http';

export function getStock(code) {
    const quantities = new Map([['A1', 3], ['B2', 0]]);
    return quantities.has(code) ? quantities.get(code) : null;
}

export function createApp() {
    return createServer((req, res) => {
        const path = new URL(req.url, 'http://localhost').pathname;
        let status = 404;
        let body = { error: 'introuvable' };
        if (req.method === 'GET' && path === '/health') {
            status = 200;
            body = { status: 'ok' };
        } else if (req.method === 'GET' && path.startsWith('/stock/')) {
            const code = path.slice('/stock/'.length);
            const quantity = getStock(code);
            if (quantity !== null) {
                status = 200;
                body = { code, quantity };
            }
        }
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
    });
}