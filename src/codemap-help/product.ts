import type { HelpProduct } from "../haven-help/HavenHelpApp";
import { codemapHelpContent } from "./content";

export const codemap: HelpProduct = {
  content: codemapHelpContent,
  path: "/products/code-map/",
  overviewAnchor: "#code-map",
  icon: "/assets/products/code-map-icon.png",
  heroImage: {
    en: { src: "/assets/products/code-map/overview-en.webp", width: 1600, height: 1000 },
    ko: { src: "/assets/products/code-map/overview-ko.webp", width: 1600, height: 1000 },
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
