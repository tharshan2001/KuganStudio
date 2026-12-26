// The Cloudflare entry point. Building a page costs far more processing than a free
// Worker is allowed, so the Next.js app runs inside a Durable Object, which gets much
// more. Each public page is then saved in Workers KV and served from there. Saving
// anything in the admin marks every saved page as out of date: the old copy is shown
// once more while a new one is built behind it.
import { DurableObject } from "cloudflare:workers";
import handler from "./.open-next/worker.js";

export class Renderer extends DurableObject {
  fetch(request) {
    // a context of its own for each request, so each one gets its own database connection
    const context = { waitUntil: (promise) => this.ctx.waitUntil(promise), passThroughOnException() {} };
    return handler.fetch(request, this.env, context);
  }
}

// Created in eastern North America, next to the database
function render(request, env) {
  return env.RENDERER.get(env.RENDERER.idFromName("site"), { locationHint: "enam" }).fetch(request);
}

// Photos uploaded in the admin are in the database, and the built-in resizer only reads
// files that ship with the site, so uploaded ones are fetched and resized here
const UPLOAD = /^\/api\/images\/[a-f0-9]{24}$/;
const WIDTHS = [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];

async function resizeUpload(request, env, url) {
  const width = Number(url.searchParams.get("w"));
  // only the sizes next/image asks for, so nobody can use up the free resizing allowance
  if (!WIDTHS.includes(width) || url.searchParams.get("q") !== "75") return new Response("Size not allowed", { status: 400 });

  const original = await render(new Request(new URL(url.searchParams.get("url"), url)), env);
  const type = original.headers.get("content-type") ?? "";
  if (original.status !== 200 || !type.startsWith("image/")) return original;

  const format = request.headers.get("accept")?.includes("image/webp") ? "image/webp" : type;
  const result = await env.IMAGES.input(original.body).transform({ width, fit: "scale-down" }).output({ format, quality: 75 });
  return new Response(result.image(), {
    headers: { "Content-Type": result.contentType(), "Cache-Control": "public, max-age=31536000, immutable", Vary: "Accept" },
  });
}

// Uploaded photos being resized are handled here, everything else by the app
function make(request, env) {
  const url = new URL(request.url);
  const upload = url.pathname === "/_next/image" && UPLOAD.test(url.searchParams.get("url") ?? "");
  return upload ? resizeUpload(request, env, url) : render(request, env);
}

const CHANGED = "changed-at";
const KEPT = ["content-type", "cache-control", "vary", "x-content-type-options", "accept-ranges"];
const KEEP = 60 * 60 * 24 * 30; // seconds before an unused copy is dropped
const RSC_HEADERS = ["rsc", "next-router-prefetch", "next-router-segment-prefetch", "next-router-state-tree", "next-url"];

async function keyFor(parts) {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(parts.join("\n")));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

// What may be saved, and under which name
async function plan(request, env, url) {
  const path = url.pathname;
  const deploy = env.CF_VERSION_METADATA?.id ?? "local";

  // Uploaded files never change, and resized pictures never change for one address
  if (/^\/api\/images\/[a-f0-9]{24}$/.test(path)) return { key: await keyFor(["file", path]), fixed: true };
  if (path === "/_next/image") {
    const webp = request.headers.get("accept")?.includes("image/webp") ? "webp" : "other";
    return { key: await keyFor(["image", deploy, url.search, webp]), fixed: true };
  }

  if (/^\/(admin|login|api|_next)(\/|$)/.test(path)) return null;
  const variant = RSC_HEADERS.map((name) => request.headers.get(name) ?? "");
  return { key: await keyFor(["page", deploy, path + url.search, ...variant]), fixed: false };
}

// Builds the answer and saves it when it is a plain, successful one
async function build(request, env, ctx, key, changed) {
  const headers = new Headers(request.headers);
  headers.delete("range"); // save the whole file, then cut the part asked for
  headers.delete("cookie"); // a saved copy is shown to everyone
  const response = await make(new Request(request, { headers }), env);
  if (response.status !== 200 || response.headers.has("set-cookie")) return response;

  const body = await response.arrayBuffer();
  const saved = { changed, headers: KEPT.filter((name) => response.headers.has(name)).map((name) => [name, response.headers.get(name)]) };
  // Details over 1024 bytes are refused, so only the headers a browser needs are kept
  ctx.waitUntil(env.PAGES.put(key, body, { metadata: saved, expirationTtl: KEEP }).catch((err) => console.error("Page not saved:", err.message)));
  return new Response(body, { status: 200, headers: response.headers });
}

function answer(request, body, headers, state) {
  const out = new Headers(headers);
  out.set("x-page-copy", state);
  // "bytes=0-99", "bytes=100-" or "bytes=-100", which iPhones need to play video
  const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  if (!range || !(range[1] || range[2])) return new Response(body, { headers: out });

  const size = body.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  out.set("Content-Range", `bytes ${start}-${end}/${size}`);
  out.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers: out });
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // One address for the site: https, without www
    const own = url.hostname === "kuganstudio.com" || url.hostname === "www.kuganstudio.com";
    if (own && (url.protocol === "http:" || url.hostname.startsWith("www."))) {
      return Response.redirect(`https://kuganstudio.com${url.pathname}${url.search}`, 301);
    }

    if (request.method !== "GET") {
      const response = await render(request, env);
      const changes = response.ok && url.pathname.startsWith("/api/") && !url.pathname.startsWith("/api/auth/");
      if (changes) await env.PAGES.put(CHANGED, String(Date.now()));
      // a deleted file must not live on as a saved copy
      if (changes && request.method === "DELETE" && url.pathname.startsWith("/api/images/")) await env.PAGES.delete(await keyFor(["file", url.pathname]));
      return response;
    }

    const wanted = await plan(request, env, url);
    if (!wanted) return render(request, env);

    const [copy, changed] = await Promise.all([
      env.PAGES.getWithMetadata(wanted.key, "arrayBuffer"),
      wanted.fixed ? "" : env.PAGES.get(CHANGED, { cacheTtl: 30 }).then((value) => value ?? ""),
    ]);
    const { value: body, metadata: info } = copy;

    if (body && info) {
      if (info.changed === changed) return answer(request, body, info.headers, "saved");
      ctx.waitUntil(build(request, env, ctx, wanted.key, changed));
      return answer(request, body, info.headers, "refreshing");
    }

    const response = await build(request, env, ctx, wanted.key, changed);
    if (response.status !== 200) return response;
    return answer(request, await response.arrayBuffer(), response.headers, "built");
  },
};

export default worker;
