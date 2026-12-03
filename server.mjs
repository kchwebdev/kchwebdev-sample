// Local preview server for the KchWebDev site. No installs needed.
// Double-click Preview.bat, or run: node server.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { exec } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || process.argv[2] || 4500);
const url = `http://localhost:${port}`;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  const requested = decodeURIComponent((req.url || "/").split("?")[0]);
  const relative = requested === "/" ? "index.html" : requested.replace(/^\/+/, "");
  const file = path.resolve(root, relative);

  if (!file.startsWith(root)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found: " + requested);
      return;
    }
    res.writeHead(200, {
      "content-type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
      "cache-control": "no-store",
    });
    res.end(data);
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`A preview is already running at ${url}`);
    if (!process.env.NO_OPEN) open(url);
    setTimeout(() => process.exit(0), 1200);
    return;
  }
  console.error(err);
});

server.listen(port, () => {
  console.log("");
  console.log("  KchWebDev site");
  console.log("  " + url);
  console.log("");
  console.log("  Close this window to stop the preview.");
  console.log("");
  if (!process.env.NO_OPEN) open(url);
});

function open(target) {
  if (process.platform === "win32") exec(`start "" "${target}"`);
  else if (process.platform === "darwin") exec(`open "${target}"`);
  else exec(`xdg-open "${target}"`);
}
