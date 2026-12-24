// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Public URL, used for canonical, hreflang, share previews and the sitemap.
  // Must match the Netlify site name.
  site: "https://hayatoyano.netlify.app",
  integrations: [react(), sitemap({ i18n: { defaultLocale: "ja", locales: { ja: "ja", en: "en" } } })],
  vite: { plugins: [tailwindcss()] },
  i18n: { defaultLocale: "ja", locales: ["ja", "en"], routing: { prefixDefaultLocale: false } },
});
