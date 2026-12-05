import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://tagihin.my.id",
  output: "static",
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
