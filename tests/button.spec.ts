import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import SButton from '../packages/base/button/button.vue';

describe('SButton', () => {
  it('renders the default button', () => {
    const wrapper = mount(SButton, { slots: { default: 'Click me' } });

    expect(wrapper.classes()).toContain('sw-button');
    expect(wrapper.classes()).toContain('sw-button-default');
    expect(wrapper.classes()).toContain('sw-button-middle');
    expect(wrapper.text()).toBe('Click me');
    expect(wrapper.attributes('type')).toBe('button');
  });

  it('applies the type and the size', () => {
    const wrapper = mount(SButton, {
      propsData: { type: 'primary', size: 'small', nativeType: 'submit' }
    });

    expect(wrapper.classes()).toContain('sw-button-primary');
    expect(wrapper.classes()).toContain('sw-button-small');
    expect(wrapper.attributes('type')).toBe('submit');
  });

  it('is disabled when the disabled prop is set', () => {
    const wrapper = mount(SButton, { propsData: { disabled: true } });

    expect(wrapper.attributes('disabled')).toBe('disabled');
    expect(wrapper.classes()).toContain('sw-button-disabled');
  });

  it('shows the spinner and disables the button while loading', () => {
    const wrapper = mount(SButton, { propsData: { loading: true } });

    expect(wrapper.classes()).toContain('sw-button-loading');
    expect(wrapper.find('.sw-button__loading').exists()).toBe(true);
    expect(wrapper.attributes('disabled')).toBe('disabled');
  });

  it('emits a click event', async () => {
    const wrapper = mount(SButton);

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')).toHaveLength(1);
  });
});
