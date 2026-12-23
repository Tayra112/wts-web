import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tayra112.github.io",
  base: process.env.BASE_PATH || "/wts-web",
  output: "static"
});
