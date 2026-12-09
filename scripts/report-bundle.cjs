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

        // Attribute source-module bytes, not compressed emitted bytes. Flatten
        // concatenated modules to avoid charging an entire group to its root.
        const { chunkGraph, moduleGraph } = stats.compilation;
        function leaves(module) {
          const nested = module.modules ? [...module.modules] : [];
          return nested.length ? nested.flatMap(leaves) : [module];
        }
        function identity(module) {
          return (module.resource || module.identifier()).replace(/\\/g, "/").split("!").pop();
        }
        function pkg(module) {
          const id = identity(module);
          const nextCompiled = id.match(/\/node_modules\/next\/dist\/compiled\/((?:@[^/]+\/)?[^/]+)/);
          if (nextCompiled) return "next/compiled/" + nextCompiled[1];
          const parts = id.split("/node_modules/");
          if (parts.length > 1) {
            const name = parts.pop().match(/^((?:@[^/]+\/)?[^/]+)/);
            return name ? name[1] : "(dependency)";
          }
          if (id.includes("/src/")) return "(application)";
          return "(runtime/other)";
        }
        function bytes(module) {
          try { return Math.max(0, module.size("javascript") || 0); }
          catch { return 0; }
        }
        function report(modules) {
          const packages = new Map();
          const unique = new Set(modules);
          for (const module of unique) {
            const size = bytes(module);
            if (!size) continue;
            const name = pkg(module);
            const p = packages.get(name) || { package: name, sourceBytes: 0, modules: 0 };
            p.sourceBytes += size;
            p.modules++;
            packages.set(name, p);
          }
          const ranked = [...packages.values()].sort((a,b) => b.sourceBytes-a.sourceBytes);
          return { moduleCount: unique.size, sourceBytes: ranked.reduce((n,p) => n+p.sourceBytes,0), packages: ranked.slice(0,18) };
        }
        const chunks = [...stats.compilation.chunks].map(chunk => {
          const files = relevant([...chunk.files]).filter(file => file.endsWith(".js"));
          const modules = [...chunkGraph.getChunkModulesIterable(chunk)].flatMap(leaves);
          return { files, modules, gzip: summarize(files).gzip };
        }).filter(chunk => chunk.files.length);
        const routeAssets = ["/", "/messages", "/notifications", "/crea-ai"].map(route => {
          const key = route === "/" ? "app/page" : "app" + route + "/page";
          return new Set(relevant([...layout, ...(entries.get(key) || [])]));
        });
        const shared = chunks.filter(chunk => chunk.files.some(file => routeAssets.every(set => set.has(file)))).sort((a,b) => b.gzip-a.gzip).slice(0,4);
        for (const chunk of shared) {
          const largest = [...new Set(chunk.modules)].sort((a,b) => bytes(b)-bytes(a)).slice(0,8).map(module => ({ module: identity(module).split("/node_modules/").pop(), package: pkg(module), sourceBytes: bytes(module) }));
          console.log("PERF_CHUNK_MODULES " + JSON.stringify({ files: chunk.files, gzip: chunk.gzip, ...report(chunk.modules), largest }));
        }
        const combined = shared.flatMap(chunk => chunk.modules);
        console.log("PERF_SHARED_PACKAGES " + JSON.stringify({ chunks: shared.length, gzip: shared.reduce((n,c)=>n+c.gzip,0), ...report(combined) }));
        for (const [index, route] of ["/", "/messages", "/notifications", "/crea-ai"].entries()) {
          const modules = chunks.filter(chunk => chunk.files.some(file => routeAssets[index].has(file))).flatMap(chunk => chunk.modules);
          console.log("PERF_ROUTE_PACKAGES " + JSON.stringify({ route, ...report(modules) }));
        }
        // Direct app -> dependency edges from modules in the shared chunks.
        const origins = new Map();
        for (const module of new Set(combined)) {
          if (pkg(module).startsWith("(")) continue;
          for (const connection of moduleGraph.getIncomingConnections(module)) {
            const origin = connection.originModule;
            if (!origin || pkg(origin) !== "(application)") continue;
            const key = identity(origin).split("/src/").pop();
            if (!origins.has(key)) origins.set(key, new Set());
            origins.get(key).add(pkg(module));
          }
        }
        console.log("PERF_APP_IMPORTERS " + JSON.stringify([...origins].map(([path, packages]) => ({ path, packages: [...packages].sort() })).sort((a,b)=>b.packages.length-a.packages.length).slice(0,30)));

        console.log("PERF_COMPLETE");
      } catch (error) {
        console.log("PERF_REPORT_ERROR " + String(error));
      }
    });
  },
};
