// Injects the server-rendered home page into dist/index.html so crawlers, link
// scanners and no-JS visitors get real content. Run after the client and SSR builds.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ssrDir = path.join(root, "dist-ssr");
const indexPath = path.join(root, "dist", "index.html");

const { render, buildFacts } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render();
const html = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
await writeFile(indexPath, html.replace(marker, `<div id="root">${appHtml}</div>`));

// Public facts for the AI chat's "Ask about my work" mode (worker/ fetches this).
const facts = JSON.stringify(buildFacts());
await writeFile(path.join(root, "dist", "facts.json"), facts);

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html; facts.json ${(facts.length / 1024).toFixed(1)} KB`);
