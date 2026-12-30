import type { Plugin } from 'vite';
import { posix } from 'path';

/**
 * Matches a font that has been inlined as a base64 data URI, for example
 * `url(data:font/woff;base64,...)`.
 */
const FONT_DATA_URI_RE = /url\((data:font\/([a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+))\)/g;

const EXTENSION_BY_MIME: Record<string, string> = {
  woff: 'woff',
  woff2: 'woff2',
  ttf: 'ttf',
  otf: 'otf'
};

/**
 * Vite inlines every asset as a base64 data URI in library mode. That is
 * convenient for small assets, but the icon font of this library is expected
 * to be shipped as a real file next to the stylesheet, so that the generated
 * CSS points at a path that resolves.
 *
 * This plugin turns the inlined fonts back into files: the font is emitted
 * into the assets directory and the data URI is replaced by the relative path
 * of the emitted file.
 */
export function fontAssetsPlugin(): Plugin {
  const emitted = new Set<string>();

  return {
    name: 'simplewidget:font-assets',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const fileName of Object.keys(bundle)) {
        const asset = bundle[fileName];
        if (asset.type !== 'asset' || !fileName.endsWith('.css')) continue;

        const code = asset.source.toString();
        if (code.indexOf('data:font/') === -1) continue;

        const replaced = code.replace(
          FONT_DATA_URI_RE,
          (_match, _dataUri: string, mime: string, base64: string) => {
            const extension = EXTENSION_BY_MIME[mime] || 'ttf';
            const fileNameOfFont = `assets/sw-icons.${extension}`;

            if (!emitted.has(fileNameOfFont)) {
              emitted.add(fileNameOfFont);
              this.emitFile({
                type: 'asset',
                fileName: fileNameOfFont,
                source: Buffer.from(base64, 'base64')
              });
            }

            const relative = posix.relative(
              posix.dirname(fileName),
              fileNameOfFont
            );
            return `url(${JSON.stringify(relative)})`;
          }
        );

        asset.source = replaced;
      }
    }
  };
}
