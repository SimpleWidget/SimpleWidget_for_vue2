import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import SInput from '../packages/base/input/input.vue';
import STextarea from '../packages/base/textarea/textarea.vue';

describe('SInput', () => {
  it('renders the value and the placeholder', () => {
    const wrapper = mount(SInput, {
      propsData: { modelValue: 'hello', placeholder: 'Type here' }
    });

    const input = wrapper.find('.sw-input__inner');
    expect((input.element as HTMLInputElement).value).toBe('hello');
    expect(input.attributes('placeholder')).toBe('Type here');
  });

  it('emits update:modelValue and input while typing', async () => {
    const wrapper = mount(SInput);

    const input = wrapper.find('.sw-input__inner');
    (input.element as HTMLInputElement).value = 'typed';
    await input.trigger('input');

    expect(wrapper.emitted('update:modelValue')).toEqual([['typed']]);
    expect(wrapper.emitted('input')).toEqual([['typed']]);
  });

  it('calls the onInput callback prop', async () => {
    const onInput = vi.fn();
    const wrapper = mount(SInput, { propsData: { onInput } });

    const input = wrapper.find('.sw-input__inner');
    (input.element as HTMLInputElement).value = 'typed';
    await input.trigger('input');

    expect(onInput).toHaveBeenCalledWith('typed');
  });

  it('calls the onFocus and onBlur callback props', async () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    const wrapper = mount(SInput, { propsData: { onFocus, onBlur } });

    const input = wrapper.find('.sw-input__inner');
    // `wrapper.trigger('focus')` calls `element.focus()`, which jsdom does not
    // report as an event, so the event is dispatched by hand.
    input.element.dispatchEvent(new Event('focus'));
    input.element.dispatchEvent(new Event('blur'));
    await wrapper.vm.$nextTick();

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(wrapper.emitted('focus')).toBeTruthy();
    expect(wrapper.emitted('blur')).toBeTruthy();
  });

  it('emits enter and search on enter', async () => {
    const wrapper = mount(SInput, { propsData: { search: true } });

    await wrapper.find('.sw-input__inner').trigger('keyup.enter');

    expect(wrapper.emitted('enter')).toBeTruthy();
    expect(wrapper.emitted('search')).toBeTruthy();
  });

  it('clears the value', async () => {
    const wrapper = mount(SInput, { propsData: { modelValue: 'hello', clear: true } });

    await wrapper.find('.sw-input__clear-btn').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([['']]);
    expect(wrapper.emitted('clear')).toBeTruthy();
  });

  it('toggles the password visibility', async () => {
    const wrapper = mount(SInput, {
      propsData: { type: 'password', modelValue: 'secret', showPassword: true }
    });

    expect(wrapper.find('.sw-input__inner').attributes('type')).toBe('password');

    await wrapper.find('.sw-input__password-btn').trigger('click');

    expect(wrapper.find('.sw-input__inner').attributes('type')).toBe('text');
  });
});

describe('STextarea', () => {
  it('renders the value', () => {
    const wrapper = mount(STextarea, { propsData: { modelValue: 'text' } });

    expect(
      (wrapper.find('.sw-textarea__inner').element as HTMLTextAreaElement).value
    ).toBe('text');
  });

  it('emits update:modelValue while typing', async () => {
    const wrapper = mount(STextarea);

    const textarea = wrapper.find('.sw-textarea__inner');
    (textarea.element as HTMLTextAreaElement).value = 'typed';
    await textarea.trigger('input');

    expect(wrapper.emitted('update:modelValue')).toEqual([['typed']]);
  });

  it('shows the character count', () => {
    const wrapper = mount(STextarea, {
      propsData: { modelValue: 'abc', maxlength: 10, showCount: true }
    });

    expect(wrapper.find('.sw-textarea__count').text()).toBe('3 / 10');
  });

  it('is disabled', () => {
    const wrapper = mount(STextarea, { propsData: { disabled: true } });

    expect(wrapper.classes()).toContain('sw-textarea--disabled');
    expect(wrapper.find('.sw-textarea__inner').attributes('disabled')).toBe(
      'disabled'
    );
  });
});
