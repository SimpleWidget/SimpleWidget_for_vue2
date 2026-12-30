import { defineConfig } from "vite";
import { createVuePlugin } from "vite-plugin-vue2";

export default defineConfig({
  plugins: [createVuePlugin()],
  root: './dev',
  css: {
    preprocessorOptions: {
      scss: {
        // The theme still uses the `@import` syntax and Vite 2 talks to Sass
        // through its legacy JS API. Both are deprecated by Dart Sass, but
        // neither is a problem for this project, so the warnings are silenced
        // on purpose. The `lighten()` / `darken()` warnings are gone: the
        // theme consumes the design tokens directly.
        silenceDeprecations: ['import', 'legacy-js-api'],
      },
    },
  },
});
