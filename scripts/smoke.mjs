import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

const base = process.argv[2] ?? 'http://127.0.0.1:8080';

async function check(path, status, payload) {
    const response = await fetch(base + path, {
        signal: AbortSignal.timeout(3000)
    });
    assert.equal(response.status, status, path);
    assert.deepEqual(await response.json(), payload, path);
}

for (let attempt = 1; attempt <= 10; attempt++) {
    try {
        await check('/health', 200, { status: 'ok' });
        await check('/articles/A1', 200, { code: 'A1', available: true });
        await check('/articles/B2', 200, { code: 'B2', available: false });
        await check('/articles/X', 404, { error: 'introuvable' });
        console.log('Services catalogue et stock validés');
        break;
    } catch (error) {
        console.error('Tentative ' + attempt + ' : ' + error.message);
        if (attempt === 10) throw error;
        await sleep(2000);
    }
}