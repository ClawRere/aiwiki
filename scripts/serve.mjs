import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'D:/self/aiwiki';
const PORT = Number(process.env.PORT || 4323);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const rel = urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath;
  const safePath = path.normalize(path.join(ROOT, rel));
  if (!safePath.startsWith(path.normalize(ROOT))) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.stat(safePath, (err, stat) => {
    const filePath = !err && stat.isDirectory() ? path.join(safePath, 'index.html') : safePath;
    fs.readFile(filePath, (readErr, buf) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(buf);
    });
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log(`AI Wiki preview server listening on http://127.0.0.1:${PORT}/`);
});
