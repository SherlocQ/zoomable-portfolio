// Builds one HTML file, the same shape as the original hub prototype:
// React 18 UMD + one inline script + inline CSS. No Tailwind, no framework bundler output.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

// Package the skill in skill/ (our maintained copy; reference/ keeps the original) so the Review writer page can offer it as a download.
// Layout inside the zip: interview-review-writer/SKILL.md and references/. Re-run the build after editing the skill.
mkdirSync("build", { recursive: true });
rmSync("build/interview-review-writer.zip", { force: true }); // zip -r only adds, so start fresh
execFileSync("zip", ["-r", "-X", "-q", join(process.cwd(), "build", "interview-review-writer.zip"), "interview-review-writer", "-x", "*.DS_Store"], { cwd: "skill" });
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const skillFiles = walk("skill/interview-review-writer").filter((f) => !f.endsWith(".DS_Store")).map((f) => f.replace("skill/", ""));
const skillZip = readFileSync("build/interview-review-writer.zip").toString("base64");

const js = await build({
  entryPoints: ["src/main.jsx"], bundle: true, write: false, format: "iife",
  loader: { ".jsx": "jsx", ".json": "json", ".jpg": "dataurl" }, minify: true, target: "es2019",
  define: { __SKILL_ZIP__: JSON.stringify(skillZip), __SKILL_FILES__: JSON.stringify(skillFiles), __SKILL_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
});
const code = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const css = readFileSync("src/styles.css", "utf8");
// Self-contained for the portfolio: React UMD inlined, fonts served from ./fonts next to the page (no CDN).
const reactJs = readFileSync("node_modules/react/umd/react.production.min.js", "utf8");
const reactDomJs = readFileSync("node_modules/react-dom/umd/react-dom.production.min.js", "utf8");
mkdirSync("dist/fonts", { recursive: true });
const FONTS = [["Inter", "inter", [400, 500, 600, 700]], ["Comfortaa", "comfortaa", [500, 600, 700]]];
let fontCss = "";
for (const [family, pkg, weights] of FONTS) for (const w of weights) {
  const file = `${pkg}-latin-${w}-normal.woff2`;
  copyFileSync(`node_modules/@fontsource/${pkg}/files/${file}`, `dist/fonts/${file}`);
  fontCss += `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};font-display:swap;src:url(./fonts/${file}) format('woff2');}`;
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Design Interview Hub</title>
<style>${fontCss}${css}</style>
</head>
<body>
<div id="root"></div>
<script>${reactJs}</script>
<script>${reactDomJs}</script>
<script>${code}</script>
</body>
</html>`;
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", html);
console.log("dist/index.html", (html.length / 1024).toFixed(0) + " KB");
