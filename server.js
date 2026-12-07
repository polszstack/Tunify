import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function respond(response, status, data) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");

  if (url.pathname === "/api/deezer/search") {
    if (request.method !== "GET") {
      respond(response, 405, { error: "Method not allowed" });
      return;
    }

    const query = url.searchParams.get("q");
    if (!query || query.length > 200) {
      respond(response, 400, { error: "A search query of up to 200 characters is required" });
      return;
    }

    try {
      const deezerUrl = new URL("https://api.deezer.com/search");
      deezerUrl.searchParams.set("q", query);
      const upstream = await fetch(deezerUrl);
      const body = await upstream.text();
      response.writeHead(upstream.status, {
        "content-type": upstream.headers.get("content-type") || "application/json",
      });
      response.end(body);
    } catch (error) {
      console.error("Deezer search request failed:", error);
      respond(response, 502, { error: "Deezer search is temporarily unavailable" });
    }
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405);
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }
  const relativePath = pathname.replace(/^[/\\]+/, "") || "index.html";
  const requestedFile = path.resolve(dist, relativePath);
  if (requestedFile !== dist && !requestedFile.startsWith(`${dist}${path.sep}`)) {
    response.writeHead(403);
    response.end();
    return;
  }

  let filePath = requestedFile;
  try {
    const contents = await readFile(filePath);
    response.writeHead(200, {
      "content-type": contentTypes[path.extname(filePath)] || "application/octet-stream",
    });
    response.end(request.method === "HEAD" ? undefined : contents);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Static file read failed:", error);
      response.writeHead(500);
      response.end("Unable to read requested file");
      return;
    }

    filePath = path.join(dist, "index.html");
    try {
      const contents = await readFile(filePath);
      response.writeHead(200, { "content-type": contentTypes[".html"] });
      response.end(request.method === "HEAD" ? undefined : contents);
    } catch (indexError) {
      console.error("Built app not found. Run npm run build first:", indexError);
      response.writeHead(404);
      response.end("Built app not found. Run npm run build first.");
    }
  }
});

const port = Number(process.env.PORT) || 4173;
server.listen(port, "0.0.0.0", () => {
  console.log(`Tunify is listening on http://localhost:${port}`);
});
