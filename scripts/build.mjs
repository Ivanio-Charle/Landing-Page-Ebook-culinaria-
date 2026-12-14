import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyJs(js) {
  return js
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function minifyHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>\s+</g, "><")
    .trim();
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, "assets", "css"), { recursive: true });
fs.mkdirSync(path.join(distDir, "assets", "js"), { recursive: true });
fs.mkdirSync(path.join(distDir, "assets", "img"), { recursive: true });

// Copy optimized images
const imgSrcDir = path.join(rootDir, "assets", "img");
for (const file of fs.readdirSync(imgSrcDir)) {
  fs.copyFileSync(path.join(imgSrcDir, file), path.join(distDir, "assets", "img", file));
}

// Minify CSS, JS, HTML
const cssRaw = fs.readFileSync(path.join(rootDir, "assets", "css", "styles.css"), "utf8");
const jsRaw = fs.readFileSync(path.join(rootDir, "assets", "js", "main.js"), "utf8");
let htmlRaw = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

// Se estiver a fazer build na Vercel, actualiza automaticamente os URLs Open Graph para o domínio real da Vercel
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
if (vercelHost) {
  const siteUrl = `https://${vercelHost.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  htmlRaw = htmlRaw.replaceAll(
    "https://ivanio-charle.github.io/Landing-Page-Ebook-culinaria-",
    siteUrl
  );
}

const cssMin = minifyCss(cssRaw);
const jsMin = minifyJs(jsRaw);
const htmlMin = minifyHtml(htmlRaw);

fs.writeFileSync(path.join(distDir, "assets", "css", "styles.css"), cssMin, "utf8");
fs.writeFileSync(path.join(distDir, "assets", "js", "main.js"), jsMin, "utf8");
fs.writeFileSync(path.join(distDir, "index.html"), htmlMin, "utf8");

console.log("Build concluída com sucesso em dist/:");
console.log(`  index.html : ${(Buffer.byteLength(htmlMin) / 1024).toFixed(1)} KB`);
console.log(`  styles.css : ${(Buffer.byteLength(cssMin) / 1024).toFixed(1)} KB`);
console.log(`  main.js    : ${(Buffer.byteLength(jsMin) / 1024).toFixed(1)} KB`);
