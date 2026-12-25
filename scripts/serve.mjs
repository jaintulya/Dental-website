import { createGzip } from "node:zlib";
import { createServer } from "node:http";
import { statSync, readFileSync, readdirSync, createReadStream } from "node:fs";
import { extname } from "node:path";
const manifest = () =>
  new Set(
    readdirSync("out", { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => (e.parentPath + "/" + e.name).replaceAll("\\", "/").slice(4)),
  );
const policies = () => JSON.parse(readFileSync("out/policies.json", "utf8"));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};
const port = Number(process.env.PORT || 3218);
let stamp, files, headers;
createServer((req, res) => {
  let path = "";
  try {
    path =
      decodeURIComponent(new URL(req.url, "http://localhost").pathname)
        .slice(1)
        .replace(/\/$/, "") || "index";
  } catch {}
  const current = statSync("out/policies.json").mtimeMs;
  if (current !== stamp) {
    files = manifest();
    headers = policies();
    stamp = current;
  }
  const key = files.has(path + ".html")
    ? path + ".html"
    : files.has(path)
      ? path
      : "404.html";
  const compressed =
    /\bgzip\b/.test(req.headers["accept-encoding"] || "") &&
    /\.(html|txt|css|js|svg|xml)$/.test(key);
  if (compressed) {
    res.setHeader("Content-Encoding", "gzip");
    res.setHeader("Vary", "Accept-Encoding");
  }
  res.writeHead(key === "404.html" ? 404 : 200, {
    "Content-Type": types[extname(key)] || "application/octet-stream",
    ...(headers[key] || headers["404.html"]),
  });
  const stream = createReadStream("out/" + key).on("error", () =>
    res.destroy(),
  );
  if (compressed) stream.pipe(createGzip()).pipe(res);
  else stream.pipe(res);
}).listen(port, "127.0.0.1", () =>
  console.log("Preview http://127.0.0.1:" + port),
);
