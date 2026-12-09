import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin } from "vite";
import { getSiteMetadata, sitePaths } from "../client/src/lib/site-metadata";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

export function pageMetadata(): Plugin {
  return {
    name: "denarixx-page-metadata",
    apply: "build",
    async writeBundle({ dir }) {
      if (!dir) return;
      const template = await readFile(join(dir, "index.html"), "utf8");
      await Promise.all([...sitePaths, "/404"].map(async (path) => {
        const { title, description, canonical, robots } = getSiteMetadata(path);
        const html = template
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
