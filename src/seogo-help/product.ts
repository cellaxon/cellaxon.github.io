import type { HelpProduct } from "../haven-help/HavenHelpApp";
import { seogoHelpContent } from "./content";
import { screenshot } from "./screenshots";

export const seogo: HelpProduct = {
  content: seogoHelpContent,
  path: "/products/seogo/",
  overviewAnchor: "#seogo",
  icon: "/assets/products/seogo-icon.webp",
  heroImage: { en: screenshot("everyone", "en"), ko: screenshot("everyone", "ko") },
  mailSubject: { en: "seogo support", ko: "seogo 문의" },
  contactSectionId: "troubleshooting",
  links: [{ href: "https://github.com/cellaxon/seogo", label: { en: "GitHub", ko: "GitHub" } }],
};
