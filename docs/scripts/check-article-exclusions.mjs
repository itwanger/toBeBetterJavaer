// 两种部署方式都会移除 dist 中已不存在的文件，因此缺少旧页或混入新稿均中止部署。
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const docs = fileURLToPath(new URL("../", import.meta.url));
const dist = join(docs, "dist");
const section = "sidebar/itwanger/ai";
const pages = join(dist, section);
const sources = new Set(JSON.parse(readFileSync(join(docs, "scripts/javabetter-ai-archive.json"), "utf8")));
const routes = new Set([...sources].map(file => file === "README.md" ? "" : file.replace(/\.md$/, ".html")));
const expected = new Set([...routes].map(route => route || "index.html"));
// VuePress 自动目录页、手写的题库跳转页。
const extra = new Set(["output/index.html", "ai-agent-top50.html", "ai-agent-top300.html"]);
for (const file of expected) {
  if (!existsSync(join(pages, file))) throw new Error(`缺少 AI 旧页，已停止部署: ${file}`);
}

// public 不走 pagePatterns。只移除未上线稿件在 dist 的独立素材目录。
for (const file of readdirSync(join(docs, "src", section))) {
  if (sources.has(file) || !/^[a-z0-9][a-z0-9-]*\.md$/.test(file)) continue;
  const name = file.slice(0, -3);
  for (const dir of [section, ""]) {
    if (!dir && ["icon", "image"].includes(name)) continue;
    if (existsSync(join(docs, "src/.vuepress/public", dir, "assets", name))) {
      rmSync(join(dist, dir, "assets", name), { recursive: true, force: true });
    }
  }
}
for (const file of readdirSync(pages, { recursive: true })) {
  if (/\.(html|md)$/i.test(file) && !expected.has(file) && !extra.has(file)) {
    throw new Error(`发现未上线的 AI 稿件: ${file}`);
  }
}
for (const file of ["llms.txt", "sitemap.xml"]) {
  const text = readFileSync(join(dist, file), "utf8");
  const links = new Set([...text.matchAll(/\/sidebar\/itwanger\/ai\/([^<)\s]*)/g)].map(m => m[1]));
  for (const route of links) {
    if (!routes.has(route)) throw new Error(`${file} 包含未上线的 AI 稿件: ${route}`);
  }
  if (file === "sitemap.xml" && links.size !== routes.size) throw new Error("站点地图缺少 AI 旧页");
}
console.log(`[AI] 已保留 ${expected.size} 个原有页面，未加入新稿。`);
