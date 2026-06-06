import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";

function htmlLangPlugin(): Plugin {
  return {
    name: "html-lang",
    transformIndexHtml(html) {
      const locale = process.env.VITE_LOCALE || "ru";
      return html.replace(/<html lang="[^"]*"/, `<html lang="${locale}"`);
    },
  };
}

export default defineConfig({
  // TODO: inject CSP meta tag (report-only initially) as defense-in-depth for v-html rendering
  plugins: [vue(), htmlLangPlugin()],
  css: {
    preprocessorOptions: {
      scss: {
        // Suppressed deprecations from Sass 1.77+: Bootstrap 5.3 uses @import (→ migrate to @use),
        // global-builtin (color functions), and if-function (conditional logic).
        // TODO: remove when Bootstrap 6 (@use-based) or project migrates off @import.
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      },
    },
  },
});
