import { mount } from '@vue/test-utils';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import SUpload from '../packages/base/upload/upload.vue';
import SSlider from '../packages/base/slider/slider.vue';
import SPagination from '../packages/base/pagination/pagination.vue';
import SCalendar from '../packages/base/calendar/calendar.vue';
import SDatePicker from '../packages/base/date-picker/date-picker.vue';
import SCountDown from '../packages/base/count-down/count-down.vue';

beforeAll(() => {
  (URL as any).createObjectURL = vi.fn(() => 'blob:mock-url');
  (URL as any).revokeObjectURL = vi.fn();
});

describe('SUpload', () => {
  function selectFiles(wrapper: any, names: string[]) {
    const input = wrapper.find('.sw-upload__input');
    const files = names.map(name => new File(['x'], name, { type: 'text/plain' }));
    Object.defineProperty(input.element, 'files', { value: files });
    return input.trigger('change');
  }

  it('adds the selected files to the preview list', async () => {
    const wrapper = mount(SUpload);

    await selectFiles(wrapper, ['a.txt']);

    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(1);
    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('emits change with the accepted files', async () => {
    const wrapper = mount(SUpload);

    await selectFiles(wrapper, ['a.txt', 'b.txt']);

    const files = wrapper.emitted('change')![0][0] as File[];
    expect(Array.isArray(files)).toBe(true);
    expect(files).toHaveLength(2);
    expect(files[0]).toBeInstanceOf(File);
    expect(files[0].name).toBe('a.txt');
  });

  it('enforces the limit', async () => {
    const wrapper = mount(SUpload, { propsData: { limit: 1 } });

    await selectFiles(wrapper, ['a.txt', 'b.txt']);

    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(1);
    expect(wrapper.emitted('exceed')).toBeTruthy();
  });

  it('emits exceed with the rejected files and the limit', async () => {
    const wrapper = mount(SUpload, { propsData: { limit: 1 } });

    await selectFiles(wrapper, ['a.txt', 'b.txt']);

    const [files, limit] = wrapper.emitted('exceed')![0] as [File[], number];
    expect(files).toHaveLength(1);
    expect(files[0].name).toBe('b.txt');
    expect(limit).toBe(1);
  });

  it('emits remove with the url and the index', async () => {
    const wrapper = mount(SUpload);

    await selectFiles(wrapper, ['a.txt', 'b.txt']);
    await wrapper.findAll('.sw-upload__remove').at(1).trigger('click');

    const [url, index] = wrapper.emitted('remove')![0] as [string, number];
    expect(url).toBe('blob:mock-url');
    expect(index).toBe(1);
  });

  it('revokes the object url when a file is removed', async () => {
    const wrapper = mount(SUpload);
    (URL as any).revokeObjectURL.mockClear();

    await selectFiles(wrapper, ['a.txt']);
    expect((URL as any).revokeObjectURL).not.toHaveBeenCalled();

    await wrapper.find('.sw-upload__remove').trigger('click');

    expect((URL as any).revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(0);
  });

  it('revokes the object urls when it is destroyed', async () => {
    const wrapper = mount(SUpload);

    await selectFiles(wrapper, ['a.txt']);
    (URL as any).revokeObjectURL.mockClear();

    wrapper.destroy();

    expect((URL as any).revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
  });
});

describe('SSlider', () => {
  function mockTrack(wrapper: any) {
    const track = wrapper.find('.sw-slider__track').element as HTMLElement;
    track.getBoundingClientRect = () =>
      ({
        left: 0,
        top: 0,
        right: 100,
        bottom: 6,
        width: 100,
        height: 6,
        x: 0,
        y: 0,
        toJSON: () => ({})
      } as DOMRect);
    return track;
  }

  it('renders the fill and the thumb', () => {
    const wrapper = mount(SSlider, { propsData: { modelValue: 40 } });

    expect(wrapper.find('.sw-slider__fill').attributes('style')).toContain('40%');
    expect(wrapper.find('.sw-slider__thumb').attributes('style')).toContain('40%');
  });

  it('moves the thumb when the track is dragged', async () => {
    const wrapper = mount(SSlider, { propsData: { modelValue: 0 } });
    const track = mockTrack(wrapper);

    track.dispatchEvent(new MouseEvent('mousedown', { clientX: 40, bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('update:modelValue')).toEqual([[40]]);
    expect(wrapper.emitted('change')).toEqual([[40]]);
  });

  it('snaps the value onto the step grid', async () => {
    const wrapper = mount(SSlider, {
      propsData: { modelValue: 0, step: 10, min: 0, max: 100 }
    });
    const track = mockTrack(wrapper);

    track.dispatchEvent(new MouseEvent('mousedown', { clientX: 33, bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('update:modelValue')).toEqual([[30]]);
  });

  it('does not move when it is disabled', async () => {
    const wrapper = mount(SSlider, {
      propsData: { modelValue: 0, disabled: true }
    });
    const track = mockTrack(wrapper);

    track.dispatchEvent(new MouseEvent('mousedown', { clientX: 40, bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });
});

describe('SPagination', () => {
  it('renders the pages', () => {
    const wrapper = mount(SPagination, { propsData: { total: 95, pageSize: 10 } });

    expect(wrapper.findAll('.sw-pagination__item')).toHaveLength(10);
    expect(wrapper.find('.sw-pagination__item--active').text()).toBe('1');
  });

  it('changes the page', async () => {
    const wrapper = mount(SPagination, { propsData: { total: 95 } });

    await wrapper.findAll('.sw-pagination__item').at(2).trigger('click');

    expect(wrapper.emitted('update:current')).toEqual([[3]]);
    expect(wrapper.emitted('change')).toEqual([[3]]);
  });

  it('ignores an invalid page number', async () => {
    const wrapper = mount(SPagination, {
      propsData: { total: 95, showJumpSearch: true }
    });

    const jump = wrapper.find('.sw-pagination__jump');
    (jump.element as HTMLInputElement).value = '';
    await jump.trigger('keyup.enter');

    expect(wrapper.emitted('update:current')).toBeFalsy();
    expect(wrapper.find('.sw-pagination__item--active').text()).toBe('1');
  });

  it('renders the page size selector', async () => {
    const wrapper = mount(SPagination, {
      propsData: { total: 95, pageSize: 10, pageSelect: [10, 20, 50] }
    });

    const select = wrapper.find('.sw-pagination__size');
    expect(select.exists()).toBe(true);
    expect(select.findAll('option')).toHaveLength(3);

    (select.element as HTMLSelectElement).value = '20';
    await select.trigger('change');

    expect(wrapper.emitted('update:pageSize')).toEqual([[20]]);
    expect(wrapper.emitted('sizeChange')).toEqual([[20]]);
    expect(wrapper.findAll('.sw-pagination__item')).toHaveLength(5);
  });
});

describe('SCalendar', () => {
  it('honours the value prop', () => {
    const wrapper = mount(SCalendar, {
      propsData: { value: new Date(2020, 0, 15) }
    });

    expect(wrapper.find('.sw-calendar__title').text()).toBe('2020年一月');
    const selected = wrapper.find('.sw-calendar__day--selected');
    expect(selected.text()).toBe('15');
  });

  it('emits the selected day', async () => {
    const wrapper = mount(SCalendar, {
      propsData: { value: new Date(2020, 0, 15) }
    });

    await wrapper.findAll('.sw-calendar__day').at(20).trigger('click');

    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('navigates between the months', async () => {
    const wrapper = mount(SCalendar, {
      propsData: { value: new Date(2020, 0, 15) }
    });

    await wrapper.findAll('.sw-calendar__nav-btn').at(1).trigger('click');
    expect(wrapper.find('.sw-calendar__title').text()).toBe('2020年二月');

    await wrapper.findAll('.sw-calendar__nav-btn').at(0).trigger('click');
    expect(wrapper.find('.sw-calendar__title').text()).toBe('2020年一月');
  });
});

describe('SDatePicker', () => {
  it('opens the calendar and selects a day', async () => {
    const wrapper = mount(SDatePicker);

    expect(wrapper.find('.sw-date-picker__calendar').exists()).toBe(false);

    await wrapper.find('.sw-date-picker__input').trigger('click');
    expect(wrapper.find('.sw-date-picker__calendar').exists()).toBe(true);

    const day = wrapper.findAll('.sw-date-picker__day').filter(d => d.text() !== '').at(0);
    await day.trigger('click');

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('input')).toBeTruthy();
  });
});

describe('SCountDown', () => {
  it('formats the remaining time', () => {
    const wrapper = mount(SCountDown, {
      propsData: { time: 3661000, autoStart: false }
    });

    expect(wrapper.find('.sw-count-down').text()).toBe('01:01:01');
  });

  it('counts down and emits finish', async () => {
    vi.useFakeTimers();
    const wrapper = mount(SCountDown, {
      propsData: { time: 2000, autoStart: true }
    });

    vi.advanceTimersByTime(2000);
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted('finish')).toBeTruthy();
    vi.useRealTimers();
  });
});
