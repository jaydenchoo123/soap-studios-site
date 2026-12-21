import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// Render the same homepage shown to visitors into the initial HTML.
// Vite still emits the usual browser bundle for the interactive experience.
const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(createElement(App));
  const filename = resolve("dist/index.html");
  const html = await readFile(filename, "utf8");
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) throw new Error("Homepage root placeholder was not found.");
  if (!markup.includes("Working with Soap Studios")) throw new Error("Homepage prerender is incomplete.");
  await writeFile(filename, html.replace(placeholder, () => `<div id="root">${markup}</div>`));
  console.log("Prerendered the public homepage into dist/index.html.");
} finally {
  await server.close();
}
