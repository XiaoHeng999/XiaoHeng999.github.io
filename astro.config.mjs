import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://xiaoheng999.github.io",
  integrations: [mdx(), sitemap()],
});
