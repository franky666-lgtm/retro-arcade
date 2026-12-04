// Rauchtest: Startseite und die Emulator-Links aus index.html müssen lokal antworten.
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const app = require('../server');

let server;
let base;

before(async () => {
    await new Promise((resolve) => {
        server = app.listen(0, '127.0.0.1', resolve);
    });
    base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('Startseite liefert 200 mit COOP/COEP-Headern', async () => {
    const res = await fetch(`${base}/`);
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers.get('cross-origin-opener-policy'), 'same-origin');
    assert.strictEqual(res.headers.get('cross-origin-embedder-policy'), 'credentialless');
});

test('jeder Emulator-Link aus index.html antwortet ohne .html-Endung', async () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
    const links = [...html.matchAll(/href="(emulator\?[^"]+)"/g)].map((m) => m[1]);
    assert.ok(links.length > 0, 'keine Emulator-Links gefunden');
    for (const link of links) {
        const res = await fetch(`${base}/${link}`, { redirect: 'manual' });
        assert.strictEqual(res.status, 200, `${link} → ${res.status}`);
    }
});
