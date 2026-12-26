import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/space-grotesk";
import "../styles.css";
import "./styles.css";
import HavenHelpApp, { type HelpProduct } from "./HavenHelpApp";

/** Shows a product's help page. The built HTML already contains the body; the dev server starts empty. */
export function mountHelp(product: HelpProduct) {
  const root = document.getElementById("root")!;
  const language = window.location.pathname.startsWith("/ko/") ? "ko" : "en";
  const app = (
    <StrictMode>
      <HavenHelpApp product={product} language={language} />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
