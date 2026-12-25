// 빌드된 첫 화면 HTML에 본문을 채운다. 스크립트를 실행하지 않는 검색 엔진과 미리보기 도구도 내용을 읽을 수 있다.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "..");
const emptyRoot = '<div id="root"></div>';
const server = await createServer({ root, appType: "custom", logLevel: "error", server: { middlewareMode: true, hmr: false, ws: false } });
try {
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  for (const [language, file] of [["en", "dist/index.html"], ["ko", "dist/ko/index.html"]]) {
    const path = resolve(root, file);
    const html = await readFile(path, "utf8");
    if (html.split(emptyRoot).length !== 2) throw new Error(`${file}에서 빈 본문 자리를 찾지 못했습니다.`);
    const body = render(language);
    if (!body.includes("<h1>")) throw new Error(`${file}의 본문이 비어 있습니다.`);
    await writeFile(path, html.replace(emptyRoot, () => `<div id="root">${body}</div>`));
    console.log(`${file}: 본문 ${body.length.toLocaleString("en-US")}자`);
  }
} finally {
  await server.close();
}
