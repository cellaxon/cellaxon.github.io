import type { HelpProduct } from "./HavenHelpApp";
import { havenHelpContent } from "./content";

const havenDesktopScreenshot = { src: "/assets/products/haven-containers.png", width: 1536, height: 1040 };

export const havenDesktop: HelpProduct = {
  content: havenHelpContent,
  path: "/products/haven-desktop/",
  overviewAnchor: "#haven",
  icon: "/assets/products/haven-icon.svg",
  heroImage: { en: havenDesktopScreenshot, ko: havenDesktopScreenshot },
  mailSubject: { en: "Haven Desktop support", ko: "Haven Desktop 문의" },
  contactSectionId: "privacy-security-support",
};
