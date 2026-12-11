import { createServer } from "node:http";
import { readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const types = {
  ".html":"text/html; charset=utf-8",
  ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8",
  ".json":"application/json; charset=utf-8",
  ".jpg":"image/jpeg",
  ".jpeg":"image/jpeg",
  ".png":"image/png",
  ".svg":"image/svg+xml",
  ".mp4":"video/mp4"
};

createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  if (request.method === "POST" && pathname === "/__save-content") {
    try {
      let raw = "";
      for await (const chunk of request) {
        raw += chunk;
        if (raw.length > 2_000_000) {
          response.writeHead(413).end(JSON.stringify({ error:"माहिती खूप मोठी आहे." }));
          return;
        }
      }
      const content = JSON.parse(raw);
      if (!content.site || !content.hero || !content.events || !content.finance) {
        response.writeHead(400, { "Content-Type":"application/json; charset=utf-8" }).end(JSON.stringify({ error:"संकेतस्थळाची माहिती अपूर्ण आहे." }));
        return;
      }
      const destination = path.join(root, "content.json");
      const temporary = path.join(root, "content.json.tmp");
      await writeFile(temporary, `${JSON.stringify(content, null, 2)}\n`, "utf8");
      await rename(temporary, destination);
      response.writeHead(200, { "Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store" }).end(JSON.stringify({ saved:true }));
    } catch {
      response.writeHead(400, { "Content-Type":"application/json; charset=utf-8" }).end(JSON.stringify({ error:"माहिती जतन करता आली नाही. JSON तपासा." }));
    }
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405).end("Method not allowed");
    return;
  }
  try {
    let filePath = path.resolve(root, `.${pathname}`);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    if ((await stat(filePath)).isDirectory()) filePath = path.join(filePath, "index.html");
    const body = await readFile(filePath);
    response.writeHead(200, { "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream", "Cache-Control":"no-store" });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(404, { "Content-Type":"text/plain; charset=utf-8" }).end("सापडले नाही.");
  }
}).listen(8000, "127.0.0.1", () => console.log("स्थानिक पूर्वदृश्य: http://localhost:8000"));
