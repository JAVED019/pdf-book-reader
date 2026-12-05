// Tiny local server: node server.js  ->  http://localhost:5180
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 5180, ROOT = __dirname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const ALLOWED = ['index.html', 'lib/'];
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
  const file = path.normalize(path.join(ROOT, p));
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (!file.startsWith(ROOT) || !ALLOWED.some(a => rel === a || rel.startsWith(a))) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, () => console.log(`PDF Book running at http://localhost:${PORT}`));
