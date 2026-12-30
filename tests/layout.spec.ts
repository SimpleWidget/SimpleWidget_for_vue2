import { mount } from '@vue/test-utils';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import SWatermark from '../packages/base/watermark/watermark.vue';
import SInfiniteScrolling from '../packages/base/infinite-scrolling/infinite-scrolling.vue';
import SBackTop from '../packages/base/back-top/back-top.vue';

beforeAll(() => {
  // jsdom has no canvas implementation.
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    font: '',
    fillStyle: '',
    rotate: vi.fn(),
    fillText: vi.fn()
  } as any);
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
    'data:image/png;base64,'
  );
});

describe('SWatermark', () => {
  it('renders the content', () => {
    const wrapper = mount(SWatermark, {
      slots: { default: '<p class="content">Content</p>' }
    });

    expect(wrapper.find('.content').exists()).toBe(true);
    expect(wrapper.classes()).toContain('sw-watermark');
  });

  it('paints the watermark text on the canvas', () => {
    // jsdom has no canvas implementation, the context is mocked.
    const context = {
      font: '',
      fillStyle: '',
      rotate: vi.fn(),
      fillText: vi.fn()
    };
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(context as any);
    const toDataURL = vi
      .spyOn(HTMLCanvasElement.prototype, 'toDataURL')
      .mockReturnValue('data:image/png;base64,');

    const wrapper = mount(SWatermark, { propsData: { text: 'secret' } });

    expect(context.fillText).toHaveBeenCalledWith('secret', 20, 50);
    expect(
      (wrapper.find('.sw-watermark').element as HTMLElement).style.backgroundImage
    ).toContain('data:image/png');

    getContext.mockRestore();
    toDataURL.mockRestore();
    wrapper.destroy();
  });
});

describe('SInfiniteScrolling', () => {
  it('emits loadMore when the bottom is reached', async () => {
    const wrapper = mount(SInfiniteScrolling, {
      slots: { default: '<p class="content">Content</p>' }
    });

    const container = wrapper.find('.sw-infinite-scrolling').element as HTMLElement;
    Object.defineProperty(container, 'scrollHeight', { value: 550 });
    Object.defineProperty(container, 'clientHeight', { value: 500 });
    Object.defineProperty(container, 'scrollTop', { value: 0, writable: true });

    container.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('loadMore')).toBeTruthy();
  });
});

describe('SBackTop', () => {
  it('is hidden until the page is scrolled', async () => {
    const wrapper = mount(SBackTop);

    expect(wrapper.find('.sw-back-top').isVisible()).toBe(false);

    document.documentElement.scrollTop = 500;
    document.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-back-top').isVisible()).toBe(true);

    document.documentElement.scrollTop = 0;
    document.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();
  });

  it('scrolls to the top when it is clicked', async () => {
    const scrollTo = vi.fn();
    (window as any).scrollTo = scrollTo;

    const wrapper = mount(SBackTop);
    document.documentElement.scrollTop = 500;
    document.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();

    await wrapper.find('.sw-back-top').trigger('click');

    expect(scrollTo).toHaveBeenCalled();
  });
});
