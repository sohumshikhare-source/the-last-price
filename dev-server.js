// Local test server (not used on Vercel). Run: MOCK=1 node dev-server.js
const http = require("http"), fs = require("fs"), path = require("path");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (url.startsWith("/api/")) {
    const file = path.join(__dirname, "api", url.slice(5) + ".js");
    if (!fs.existsSync(file)) { res.statusCode = 404; return res.end("{}"); }
    let body = ""; req.on("data", c => body += c);
    req.on("end", () => {
      req.body = body ? JSON.parse(body) : {};
      res.status = c => { res.statusCode = c; return res; };
      res.json = o => { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(o)); };
      require(file)(req, res);
    });
  } else {
    const f = path.join(__dirname, "public", url === "/" ? "index.html" : url);
    if (!fs.existsSync(f)) { res.statusCode = 404; return res.end("not found"); }
    res.setHeader("content-type", f.endsWith(".html") ? "text/html" : "text/plain"); res.end(fs.readFileSync(f));
  }
}).listen(port, () => console.log("http://localhost:" + port));
