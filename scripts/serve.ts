import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer, type ServerResponse } from "node:http";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = normalize(join(__dirname, "..", "dist"));
const INDEX_HTML = join(DIST, "index.html");
const PORT = Number(process.env.PORT ?? 4173);

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

function cacheControlFor(pathname: string): string {
  if (pathname.startsWith("/assets/")) {
    return "public, max-age=31536000, immutable";
  }
  if (pathname === "/" || pathname === "/index.html") {
    return "no-cache";
  }
  return "public, max-age=3600";
}

async function isRegularFile(filePath: string): Promise<boolean> {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

function sendFile(
  res: ServerResponse,
  filePath: string,
  cacheControl: string,
  isHead: boolean,
): void {
  const contentType = MIME_TYPES[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
  });
  if (isHead) {
    res.end();
    return;
  }
  createReadStream(filePath).pipe(res);
}

async function serveIndexFallback(res: ServerResponse, isHead: boolean): Promise<void> {
  if (await isRegularFile(INDEX_HTML)) {
    sendFile(res, INDEX_HTML, "no-cache", isHead);
    return;
  }
  res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(isHead ? undefined : "Build artifacts missing. Run `pnpm run build` first.");
}

async function serveFromDist(
  res: ServerResponse,
  rawPathname: string,
  isHead: boolean,
): Promise<void> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    res.writeHead(400);
    res.end(isHead ? undefined : "Bad Request");
    return;
  }

  if (decoded.includes("\0")) {
    res.writeHead(400);
    res.end(isHead ? undefined : "Bad Request");
    return;
  }

  const effectivePath = decoded.endsWith("/") ? `${decoded}index.html` : decoded;
  const relPath = effectivePath.replace(/^\/+/, "");
  const target = normalize(join(DIST, relPath));

  if (target !== DIST && !target.startsWith(DIST + sep)) {
    res.writeHead(403);
    res.end(isHead ? undefined : "Forbidden");
    return;
  }

  if (await isRegularFile(target)) {
    sendFile(res, target, cacheControlFor(effectivePath), isHead);
    return;
  }

  // 对明确请求静态资源或 /assets/ 路径的缺失文件返回真实 404，避免 MIME 类型错乱
  if (decoded.startsWith("/assets/") || extname(decoded) !== "") {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(isHead ? undefined : "Not Found");
    return;
  }

  await serveIndexFallback(res, isHead);
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    res.end("Method Not Allowed");
    return;
  }
  const isHead = req.method === "HEAD";
  try {
    const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
    void serveFromDist(res, url.pathname, isHead);
  } catch {
    res.writeHead(400);
    res.end(isHead ? undefined : "Bad Request");
  }
});

server.listen(PORT, () => {
  console.log(`[node] hyperframes-site listening on port ${PORT} (serving ./dist)`);
});
