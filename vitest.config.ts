import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // The full build of Vue is used, the tests define wrapper components
      // with a string template.
      vue: 'vue/dist/vue.esm.js'
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.ts'],
    setupFiles: ['tests/setup.ts'],
    server: {
      deps: {
        inline: ['@vue/test-utils']
      }
    }
  }
});
