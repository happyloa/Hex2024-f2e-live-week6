// 模擬 Cloudflare Pages 提供 dist：省略 .html、套用 _redirects、找不到時回 404.html
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("dist");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const redirects = new Map(
  readFileSync(join(root, "_redirects"), "utf8")
    .split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(([from, , status]) => from && status?.startsWith("3"))
    .map(([from, to, status]) => [from, { to, status: Number(status) }]),
);
const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  const redirect = redirects.get(pathname);
  if (redirect) {
    response.writeHead(redirect.status, { location: redirect.to }).end();
    return;
  }

  const path = normalize(join(root, decodeURIComponent(pathname)));
  const found =
    path.startsWith(root) &&
    [path, `${path}.html`, join(path, "index.html")].find(isFile);
  const file = found || join(root, "404.html");
  response.writeHead(found ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}/`);
});
