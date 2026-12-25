import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import type { Language } from "./content";

/** 빌드할 때 첫 화면의 HTML 본문을 만든다(scripts/prerender.mjs). */
export function render(language: Language) {
  return renderToString(
    <StrictMode>
      <App initialLanguage={language} />
    </StrictMode>,
  );
}
