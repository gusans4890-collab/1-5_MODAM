// MODAM local server: serves this folder at http://localhost:8080 (YouTube & screen share need http, not file://)
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = Number(process.env.PORT) || 8080;
const types = { ".html": "text/html; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  let f = path.normalize(path.join(root, decodeURIComponent(req.url.split("?")[0])));
  if (!f.startsWith(root)) { res.writeHead(403); res.end(); return; }
  if (f === root || f.endsWith(path.sep)) f = path.join(f, "index.html");
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": types[path.extname(f).toLowerCase()] || "application/octet-stream" });
    res.end(d);
  });
}).listen(port, "127.0.0.1", () => console.log("MODAM → http://localhost:" + port + "  (이 창을 닫으면 서버가 꺼져요)"));
