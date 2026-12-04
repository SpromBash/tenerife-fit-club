// Configuración de Astro. Todo es estático (HTML generado en la build):
// por eso la web es rápida y se puede alojar gratis en cualquier sitio.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/site.ts";

export default defineConfig({
  // SITE_URL y BASE_PATH los pone el workflow de GitHub Pages.
  site: process.env.SITE_URL ?? site.url, // dominio final: lo usan el sitemap, la URL canónica y Open Graph
  base: process.env.BASE_PATH ?? site.base ?? "/",   // "/repo/" si se publica en GitHub Pages sin dominio propio
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (page) => !page.includes("/og") })],
  vite: { plugins: [tailwindcss()] },
});
