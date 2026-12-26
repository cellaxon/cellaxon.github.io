import type { HelpProduct } from "./HavenHelpApp";
import { havenHelpContent } from "./content";

export const havenDesktop: HelpProduct = {
  content: havenHelpContent,
  path: "/products/haven-desktop/",
  overviewAnchor: "#haven",
  icon: "/assets/products/haven-icon.svg",
  heroImage: {
    en: { src: "/assets/products/haven-desktop/detail-en.webp", width: 1536, height: 1040 },
    ko: { src: "/assets/products/haven-desktop/detail-ko.webp", width: 1536, height: 1040 },
  },
  mailSubject: { en: "Haven Desktop support", ko: "Haven Desktop 문의" },
  contactSectionId: "privacy-security-support",
};
