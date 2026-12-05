// Local dev server: serves public/ and runs api/check.js. Usage: node dev.js  (reads .env)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

try { process.loadEnvFile('.env'); } catch { console.log('no .env found, API calls will fail and the page falls back to rules'); }
const { default: handler } = await import('./api/check.js');

const root = path.resolve('public');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
  if (req.url.startsWith('/api/check')) {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 4_000_000) req.destroy(); });
    req.on('end', () => {
      try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
      res.status = c => { res.statusCode = c; return res; };
      res.json = o => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(o)); };
      handler(req, res);
    });
    return;
  }
  const rel = req.url.split('?')[0].replace(/^\/+/, '') || 'index.html';
  const file = path.resolve(root, rel);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) { res.statusCode = 404; return res.end('not found'); }
  res.setHeader('content-type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'));
