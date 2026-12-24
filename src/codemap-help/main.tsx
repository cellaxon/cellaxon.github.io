import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/space-grotesk";
import "../styles.css";
import "../haven-help/styles.css";
import HavenHelpApp, { type HelpProduct } from "../haven-help/HavenHelpApp";
import { codemapHelpContent } from "./content";

const codemap: HelpProduct = {
  content: codemapHelpContent,
  path: "/products/code-map/",
  overviewAnchor: "#code-map",
  icon: "/assets/products/code-map-icon.png",
  heroImage: {
    en: { src: "/assets/products/code-map/overview-en.png", width: 1600, height: 1000 },
    ko: { src: "/assets/products/code-map/overview-ko.png", width: 1600, height: 1000 },
  },
  mailSubject: { en: "CELLAXON Code Map support", ko: "CELLAXON Code Map 문의" },
  contactSectionId: "privacy",
  links: [
    {
      href: "https://marketplace.visualstudio.com/items?itemName=cellaxon.cellaxon-code-map",
      label: { en: "VS Code Marketplace", ko: "VS Code Marketplace" },
    },
    {
      href: "https://open-vsx.org/extension/cellaxon/cellaxon-code-map",
      label: { en: "Open VSX", ko: "Open VSX" },
    },
  ],
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HavenHelpApp product={codemap} />
  </StrictMode>,
);
