// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Hosted on GitHub Pages at https://yanocv.github.io/portfolio-website/
  site: "https://yanocv.github.io",
  base: "/portfolio-website",
  trailingSlash: "always",
  integrations: [react(), sitemap({ i18n: { defaultLocale: "ja", locales: { ja: "ja", en: "en" } } })],
  vite: { plugins: [tailwindcss()] },
  i18n: { defaultLocale: "ja", locales: ["ja", "en"], routing: { prefixDefaultLocale: false } },
});
