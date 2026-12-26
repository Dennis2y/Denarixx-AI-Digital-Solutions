import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getSiteMetadata, sitePaths } from "../client/src/lib/site-metadata";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

async function renderPages(config: ResolvedConfig, dir: string) {
  const outDir = await mkdtemp(join(dir, "../render-"));
  try {
    await build({
      configFile: false,
      root: config.root,
      resolve: { alias: config.resolve.alias },
      plugins: [react()],
      build: {
        ssr: join(config.root, "../script/render-page.tsx"),
        outDir,
        copyPublicDir: false,
        emptyOutDir: false,
        rollupOptions: { output: { entryFileNames: "render-page.mjs" } },
      },
    });
    const { renderPage } = await import(pathToFileURL(join(outDir, "render-page.mjs")).href);
    return new Map([...sitePaths, "/404"].map(path => [path, renderPage(path)]));
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
}

export function pageMetadata(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "denarixx-page-metadata",
    apply: "build",
    configResolved(resolved) { config = resolved; },
    async writeBundle({ dir }) {
      if (!dir) return;
      const template = await readFile(join(dir, "index.html"), "utf8");
      const pages = await renderPages(config, dir);
      await Promise.all(Array.from(pages, async ([path, content]) => {
        const { title, description, canonical, robots } = getSiteMetadata(path);
        const html = template
          .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
          .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(description) + '"')
          .replace(/(<meta property="og:title" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(title) + '"')
          .replace(/(<meta property="og:description" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(description) + '"')
          .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, () => canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : "")
          .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, () => canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : "")
          .replace(/(<meta name="robots" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(robots) + '"')
          .replace(/(<meta name="twitter:title" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(title) + '"')
          .replace(/(<meta name="twitter:description" content=")[^"]*"/, (_, prefix) => prefix + escapeHtml(description) + '"');
        await writeFile(join(dir, path === "/" ? "index.html" : path.slice(1) + ".html"), html);
      }));
    },
  };
}
