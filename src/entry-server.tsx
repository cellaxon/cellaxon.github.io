import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import type { Language } from "./content";
import HavenHelpApp from "./haven-help/HavenHelpApp";
import { codemap } from "./codemap-help/product";
import { seogo } from "./seogo-help/product";
import { devpulse } from "./devpulse-help/product";
import { havenDesktop } from "./haven-help/product";
import { havenVscode } from "./haven-vscode-help/product";

/** 빌드할 때 본문을 채울 페이지 목록(scripts/prerender.mjs). path는 슬래시로 시작하고 끝난다. */
export function renderPages() {
  const languages: { language: Language; prefix: string }[] = [
    { language: "en", prefix: "" },
    { language: "ko", prefix: "/ko" },
  ];
  return languages.flatMap(({ language, prefix }) => [
    { path: `${prefix}/`, body: renderToString(<StrictMode><App initialLanguage={language} /></StrictMode>) },
    ...[devpulse, havenVscode, codemap, seogo, havenDesktop].map((product) => ({
      path: `${prefix}${product.path}`,
      body: renderToString(<StrictMode><HavenHelpApp product={product} language={language} /></StrictMode>),
    })),
  ]);
}
