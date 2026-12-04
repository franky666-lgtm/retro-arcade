const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 8080;

// Kein Query-Parsing: der Server braucht req.query nicht (?os= liest das Frontend).
// Damit läuft qs (von express gepinnt, offene Advisories) nie auf Anfragedaten.
app.set('query parser', false);

// WASM MIME-Type
express.static.mime.define({ 'application/wasm': ['wasm'] });

// Statische Dateien
// extensions: ['html'] — index.html verlinkt "emulator?os=…" ohne Endung (wie GitHub Pages);
// ohne diese Option antwortet Express lokal mit 404.
app.use(express.static(path.join(__dirname, 'public'), {
    extensions: ['html'],
    setHeaders: (res, filePath) => {
        if (filePath.endsWith('.wasm')) {
            res.set('Content-Type', 'application/wasm');
        }
        // SharedArrayBuffer Support (credentialless erlaubt Cross-Origin CDN-Streaming)
        res.set('Cross-Origin-Opener-Policy', 'same-origin');
        res.set('Cross-Origin-Embedder-Policy', 'credentialless');
    }
}));

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`\n  🕹️  Retro OS Arcade läuft!`);
        console.log(`  → http://localhost:${PORT}\n`);
    });
}

module.exports = app;
