// 링크 공유 이미지(1200x630)를 만든다: public/assets/og/home-{en,ko}.png
// Chromium 계열 브라우저가 필요하다. 다른 위치에 있으면 BROWSER_PATH로 알려 준다.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { copy } from "../src/content.ts";
import { allSourceOpen } from "../src/licenses.ts";

const root = resolve(import.meta.dirname, "..");
const url = (path) => pathToFileURL(resolve(root, path)).href;
const browser = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!browser) throw new Error("Chromium 계열 브라우저를 찾지 못했습니다. BROWSER_PATH를 지정하세요.");

const subtitles = allSourceOpen
  ? { en: "Open-source tools for developers", ko: "개발자를 위한 오픈소스 도구" }
  : { en: "Free tools for developers", ko: "개발자를 위한 무료 도구" };

const work = mkdtempSync(join(tmpdir(), "cellaxon-og-"));
mkdirSync(resolve(root, "public/assets/og"), { recursive: true });
try {
  for (const language of ["en", "ko"]) {
    const { titleLead, titleAccent } = copy[language].hero;
    const page = join(work, `${language}.html`);
    const output = resolve(root, `public/assets/og/home-${language}.png`);
    rmSync(output, { force: true });
    writeFileSync(page, `<!doctype html><html lang="${language}"><meta charset="utf-8">
<link rel="stylesheet" href="${url("node_modules/@fontsource-variable/space-grotesk/index.css")}">
<link rel="stylesheet" href="${url("node_modules/@fontsource-variable/noto-sans-kr/index.css")}">
<style>
body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#fff;color:#17131d;word-break:keep-all;font-family:"Space Grotesk Variable","Noto Sans KR Variable",sans-serif}
html[lang=ko] body{font-family:"Noto Sans KR Variable",sans-serif}
.art{position:absolute;right:-144px;top:-44px;width:744px;-webkit-mask-image:radial-gradient(56% 58% at 54% 46%,#000 62%,transparent)}
.logo{position:absolute;left:72px;top:56px;height:60px}
.text{position:absolute;left:72px;bottom:66px}
h1{margin:0;font-size:112px;font-weight:700;line-height:1.1;letter-spacing:-.045em}
h1 span{display:block;width:max-content;padding-right:.06em}
.accent{background:linear-gradient(120deg,#cd4469,#c30076 48%,#4e1b87);-webkit-background-clip:text;background-clip:text;color:transparent}
p{margin:34px 0 0;font-size:40px;line-height:1.3;color:#625b68}
</style>
<img class="art" src="${url("public/assets/hero/neural-signal.png")}"><img class="logo" src="${url("public/assets/brand/cellaxon-lockup.png")}">
<div class="text"><h1><span>${titleLead}</span><span class="accent">${titleAccent}</span></h1><p>${subtitles[language]}</p></div></html>`);
    const result = spawnSync(browser, [
      "--headless=new", "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1",
      `--user-data-dir=${join(work, "profile")}`, "--window-size=1200,630", "--virtual-time-budget=8000",
      `--screenshot=${output}`, pathToFileURL(page).href,
    ], { encoding: "utf8", timeout: 60_000 });
    if (!existsSync(output)) throw new Error(result.stderr || `${output}을 만들지 못했습니다.`);
    console.log(output);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
