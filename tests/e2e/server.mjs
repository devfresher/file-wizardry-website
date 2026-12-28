// Serves dist/ with the site-wide headers from _headers, so browser tests run under the production CSP.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve('dist');
const port = Number(process.env.PORT ?? 4322);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.wasm': 'application/wasm',
};

const block = fs.readFileSync(path.join(root, '_headers'), 'utf8').split(/\n\s*\n/)[0];
const headers = Object.fromEntries(
  block
    .split('\n')
    .slice(1)
    .map((line) => line.trim().match(/^([^:]+):\s*(.*)$/))
    .filter(Boolean)
    .map(([, name, value]) => [name, value]),
);

const resolve = (pathname) => {
  const file = path.join(root, pathname);
  if (!file.startsWith(root)) return undefined;
  return [pathname === '/' ? path.join(root, 'index.html') : file, `${file}.html`].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
};

http
  .createServer((req, res) => {
    const file = resolve(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    const target = file ?? path.join(root, '404.html');
    res.writeHead(file ? 200 : 404, { ...headers, 'Content-Type': types[path.extname(target)] ?? 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  })
  .listen(port, '127.0.0.1');
