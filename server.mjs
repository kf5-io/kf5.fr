// Sert le site compilé (site/) en local ; Apache le publie sur kf5.fr.
import { resolve, sep } from "node:path";

const root = resolve(import.meta.dir, process.env.SITE_DIR || "site");

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: Number(process.env.PORT ?? 3004),
  async fetch(req) {
    if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 405 });
    const url = new URL(req.url);
    let path;
    try {
      path = resolve(root, "." + decodeURIComponent(url.pathname));
    } catch {
      return new Response("Adresse invalide", { status: 400 });
    }
    if (path !== root && !path.startsWith(root + sep)) return new Response(null, { status: 404 });

    const headers = {
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
      "Cache-Control": url.pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "public, max-age=300",
    };

    const file = Bun.file(path);
    if (await file.exists()) return new Response(file, { headers });
    const index = Bun.file(resolve(path, "index.html"));
    if (await index.exists()) {
      if (url.pathname.endsWith("/")) return new Response(index, { headers });
      // Adresse relative, sans doubles barres : jamais de redirection vers un autre site.
      return new Response(null, { status: 308, headers: { Location: url.pathname.replace(/^\/+/, "/") + "/" + url.search } });
    }
    return new Response(Bun.file(resolve(root, "404.html")), { status: 404, headers: { ...headers, "Cache-Control": "no-store" } });
  },
});

console.log(`kf5.fr sur http://${server.hostname}:${server.port}`);
