import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gzipSync, brotliCompressSync, constants } from "node:zlib";

const root = ".next";
const cache = new Map();
function measure(asset) {
  if (!cache.has(asset)) {
    const bytes = readFileSync(join(root, asset));
    cache.set(asset, { raw: bytes.length, gzip: gzipSync(bytes).length,
      brotli: brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }).length });
  }
  return cache.get(asset);
}
function sum(assets) {
  const result = { count: assets.length, raw: 0, gzip: 0, brotli: 0 };
  for (const asset of assets) {
    const size = measure(asset);
    for (const key of ["raw", "gzip", "brotli"]) result[key] += size[key];
  }
  return result;
}
function walk(path) {
  return readdirSync(join(root, path), { withFileTypes: true }).flatMap(entry => {
    const relative = path + "/" + entry.name;
    return entry.isDirectory() ? walk(relative) : [relative];
  });
}
const all = walk("static");
for (const route of ["/", "/messages", "/notifications", "/crea-ai"]) {
  const name = route === "/" ? "index" : route.slice(1);
  const candidates = ["server/app/" + name + ".html", "server/app/" + name + "/index.html"];
  const path = candidates.find(file => existsSync(join(root, file)));
  if (!path) throw new Error("Missing prerendered HTML for " + route);
  const html = readFileSync(join(root, path), "utf8");
  const assets = new Set();
  for (const match of html.matchAll(/<(?:script|link)\b[^>]*>/gi)) {
    for (const attribute of match[0].matchAll(/\b(?:src|href)=["']\/_next\/(static\/[^"'?]+)(?:\?[^"']*)?["']/gi)) {
      if (/\.(?:js|css)$/.test(attribute[1])) assets.add(attribute[1]);
    }
  }
  const js = [...assets].filter(asset => asset.endsWith(".js"));
  const css = [...assets].filter(asset => asset.endsWith(".css"));
  if (!js.length || !css.length) throw new Error("Missing JS/CSS asset references for " + route);
  console.log("PERF_ROUTE " + JSON.stringify({ route, htmlBytes: Buffer.byteLength(html), js: sum(js), css: sum(css) }));
  console.log("PERF_TOP " + JSON.stringify({ route, assets: [...assets].map(asset => ({ asset, ...measure(asset) })).sort((a,b) => b.gzip-a.gzip).slice(0,5) }));
}
console.log("PERF_TOTAL " + JSON.stringify({ js: sum(all.filter(asset => asset.endsWith(".js"))), css: sum(all.filter(asset => asset.endsWith(".css"))) }));
console.log("PERF_COMPLETE");
