// Servidor mínimo para la carpeta out/, similar a GitHub Pages (sin dependencias).
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

// Al compilar en Windows, Next.js guarda "__next.a.b.txt" como "__next.a/b.txt".
function windowsExportPath(file) {
  return file.replace(
    /__next\.([^\\/]+)\.txt$/,
    (_, segments) => `__next.${segments.replace(/\./g, "/")}.txt`,
  );
}

async function send(response, status, file) {
  const body = await readFile(file);
  response.writeHead(status, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
  });
  response.end(body);
}

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    let file = join(root, decodeURIComponent(pathname));
    if (file !== root && !file.startsWith(root + sep)) throw new Error("fuera de out/");
    if (pathname.endsWith("/")) file = join(file, "index.html");
    await send(response, 200, file).catch(() =>
      send(response, 200, windowsExportPath(file)),
    );
  } catch {
    await send(response, 404, join(root, "404.html")).catch(() => {
      response.writeHead(404).end();
    });
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
