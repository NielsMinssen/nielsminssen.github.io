// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://nielsminssen.github.io",
  i18n: {
    locales: ["fr", "en"],
    defaultLocale: "fr",
    routing: { prefixDefaultLocale: false },
  },
});
