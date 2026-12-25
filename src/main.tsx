import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/noto-sans-kr";
import App from "./App";
import type { Language } from "./content";
import "./styles.css";

function requestedLanguage(): Language {
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  if (queryLanguage === "ko" || queryLanguage === "en") return queryLanguage;
  return window.location.pathname.startsWith("/ko") ? "ko" : "en";
}

const root = document.getElementById("root")!;
const language = requestedLanguage();
const app = (
  <StrictMode>
    <App initialLanguage={language} />
  </StrictMode>
);

// 빌드한 HTML에는 본문이 이미 들어 있다. ?lang으로 다른 언어를 부르거나 개발 서버라면 새로 그린다.
if (root.hasChildNodes() && document.documentElement.lang === language) hydrateRoot(root, app);
else createRoot(root).render(app);
