import type { UserConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import { resolve } from 'path';
import { fontAssetsPlugin } from './scripts/font-assets-plugin';

/**
 * Two builds are configured here:
 *
 * - the default build compiles the demo application in `dev/`
 * - the `lib` build (`--mode lib`) compiles the publishable library
 */
export default ({ mode }: { mode: string }): UserConfig => {
  const shared = {
    plugins: [vue()],
    css: {
      preprocessorOptions: {
        scss: {
          // The modern Sass API is used, the legacy one is deprecated.
          api: 'modern' as const,
          // The theme still uses the `@import` syntax. The Sass colour helpers
          // were replaced by the design tokens, so the only remaining
          // deprecation is the `@import` one, which is silenced on purpose.
          silenceDeprecations: ['import'],
        },
      },
    },
  };

  if (mode === 'lib') {
    return {
      ...shared,
      root: '.',
      plugins: [...shared.plugins, fontAssetsPlugin()],
      build: {
        outDir: 'dist',
        emptyOutDir: true,
        // A library ships one single stylesheet.
        cssCodeSplit: false,
        lib: {
          entry: resolve(__dirname, 'packages/index.ts'),
          name: 'SimpleWidget',
          fileName: (format: string) =>
            format === 'cjs'
              ? 'simplewidget-for-vue2.cjs'
              : `simplewidget-for-vue2.${format}.js`,
          formats: ['es', 'umd', 'cjs'] as const,
        },
        rollupOptions: {
          // Vue is a peer dependency and must never be bundled.
          external: ['vue'],
          output: {
            exports: 'named' as const,
            globals: {
              vue: 'Vue',
            },
            assetFileNames: (assetInfo: { names?: string[] }) => {
              const name = assetInfo.names?.[0] || '';
              // The stylesheet of the library is referenced as
              // `simplewidget-for-vue2/style.css`, so it lives next to the
              // bundles instead of inside the assets directory.
              if (name === 'style.css') return 'style.css';
              return 'assets/[name].[hash][extname]';
            },
          },
        },
      },
    };
  }

  return {
    ...shared,
    root: './dev',
  };
};
