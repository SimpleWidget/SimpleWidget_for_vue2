import { vi } from 'vitest';

/**
 * jsdom has no canvas implementation. The watermark paints its text on a
 * canvas, so the context is mocked here to keep the output of the test run
 * clean.
 */
if (typeof HTMLCanvasElement !== 'undefined') {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    font: '',
    fillStyle: '',
    rotate: vi.fn(),
    fillText: vi.fn()
  } as any);

  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
    'data:image/png;base64,'
  );
}
