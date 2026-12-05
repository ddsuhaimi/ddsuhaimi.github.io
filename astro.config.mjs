// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Served from the root of the user site (ddsuhaimi.github.io).
const site = process.env.SITE_URL || "https://ddsuhaimi.github.io";
const base = process.env.BASE_PATH ?? "/";
export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
  image: { service: { entrypoint: "astro/assets/services/sharp" } },
});
