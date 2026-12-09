const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const { gzipSync, brotliCompressSync, constants } = require("node:zlib");

module.exports = {
  apply(compiler) {
    compiler.hooks.done.tap("CUPerformanceReport", stats => {
      if (stats.hasErrors()) return;
      try {
        const cache = new Map();
        function measure(file) {
          if (!cache.has(file)) {
            const bytes = readFileSync(join(compiler.outputPath, file));
            cache.set(file, { raw: bytes.length, gzip: gzipSync(bytes).length,
              brotli: brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }).length });
          }
          return cache.get(file);
        }
        function summarize(files) {
          const result = { count: files.length, raw: 0, gzip: 0, brotli: 0 };
          for (const file of files) {
            const size = measure(file);
            for (const key of ["raw", "gzip", "brotli"]) result[key] += size[key];
          }
          return result;
        }
        const relevant = files => [...new Set(files)].filter(file => /\.(js|css)$/.test(file) && existsSync(join(compiler.outputPath, file)));
        const entries = new Map([...stats.compilation.entrypoints].map(([name, entry]) => [name, relevant(entry.getFiles())]));
        console.log("PERF_ENTRIES " + JSON.stringify([...entries.keys()]));
        const layout = [...entries].filter(([name]) => name === "app/layout" || name === "main-app" || name === "webpack").flatMap(([, files]) => files);
        for (const route of ["/", "/messages", "/notifications", "/crea-ai"]) {
          const key = route === "/" ? "app/page" : "app" + route + "/page";
          const entry = entries.get(key);
          if (!entry) {
            console.log("PERF_MISSING " + key);
            continue;
          }
          const files = relevant([...layout, ...entry]);
          const js = files.filter(file => file.endsWith(".js"));
          const css = files.filter(file => file.endsWith(".css"));
          console.log("PERF_ROUTE " + JSON.stringify({ route, method: "webpack-entrypoint-plus-root-layout", js: summarize(js), css: summarize(css) }));
          console.log("PERF_TOP " + JSON.stringify({ route, assets: files.map(file => ({ file, ...measure(file) })).sort((a,b) => b.gzip-a.gzip).slice(0,5) }));
        }
        const all = relevant(stats.compilation.getAssets().map(asset => asset.name));
        console.log("PERF_TOTAL " + JSON.stringify({ js: summarize(all.filter(file => file.endsWith(".js"))), css: summarize(all.filter(file => file.endsWith(".css"))) }));
        console.log("PERF_COMPLETE");
      } catch (error) {
        console.log("PERF_REPORT_ERROR " + String(error));
      }
    });
  },
};
