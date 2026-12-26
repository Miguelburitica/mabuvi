import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // GitHub Pages sets SITE_URL in .github/workflows/pages.yml
    url: process.env.SITE_URL ?? "https://mabuvi.vercel.app/",
    title: "mabuvi",
    description:
      "Tecnología y desarrollo agéntico, temas de harness y diseño de pipelines de agentes.",
    author: "Miguel Buriticá",
    profile: "https://www.linkedin.com/in/miguel-antonio-buritica-vargas/",
    lang: "es",
    timezone: "America/Bogota",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Miguelburitica/mabuvi/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/Miguelburitica",
      linkTitle: "Miguel Buriticá en GitHub",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/miguel-antonio-buritica-vargas/",
      linkTitle: "Miguel Buriticá en LinkedIn",
    },
  ],
  shareLinks: [
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
    },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "mail", url: "mailto:?subject=Te%20comparto%20este%20post&body=" },
  ],
});
