// https://nuxt.com/docs/api/configuration/nuxt-config

let hasRun = false;
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/image", "@nuxt/ui", "@nuxt/content", "nuxt-studio"],
  css: ["~/assets/css/main.css"],
  content: {
    renderer: {
      anchorLinks: false,
    },
  },
  studio: {
    meta: {
      components: {
        exclude: ["U*", "ProseAccordion*"],
      },
    },
  },
  hooks: {
    "components:extend"(components) {
      if (hasRun) return;
      hasRun = true;
      components.forEach((c) => {
        if (c.filePath.includes("app/components/content")) {
          console.log(c.pascalName);
          c.global = true;
        }
      });
    },
  },
});
