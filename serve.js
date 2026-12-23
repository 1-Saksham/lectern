// Local preview: node serve.js, then open http://localhost:4173
// YouTube refuses to play embeds on pages opened as files, so a local server is needed.
const http = require("http"), fs = require("fs"), path = require("path");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const files = new Set(["index.html", "style.css", "app.js", "courses.js", "quizzes.js", "formulas.js", "circuits.js"]);
const port = process.env.PORT || 4173;
http.createServer((req, res) => {
  const name = req.url.split("?")[0].slice(1) || "index.html";
  if (!files.has(name)) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": `${types[path.extname(name)]}; charset=utf-8`, "Cache-Control": "no-cache" });
  fs.createReadStream(path.join(__dirname, name)).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`Lectern is running at http://localhost:${port}`));
