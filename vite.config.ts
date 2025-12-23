import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [
    {
      name: "debug",
      transform(_, id, options) {
        if (id.endsWith("Comp.vue")) {
          console.log(`\n[debug] File: ${id}`);
          console.log(`[debug] options.ssr: ${options?.ssr}\n`);
        }
      },
    },
    vue(),
  ],

  environments: {
    custom: {
      // consumer: "client",
      build: {
        ssr: false,
        lib: {
          entry: "./Comp.vue",
          formats: ["es"],
          fileName: "Comp",
        },
      },
    },
  },

  builder: {
    buildApp: async (builder) => {
      await builder.build(builder.environments["custom"]);
    },
  },
});
