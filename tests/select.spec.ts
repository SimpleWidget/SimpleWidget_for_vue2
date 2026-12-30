import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import SSelect from '../packages/base/select/select.vue';
import SOption from '../packages/base/option/option.vue';

const Parent = {
  components: { SSelect, SOption },
  props: {
    value: { type: String, default: '' },
    clearable: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    filterable: { type: Boolean, default: false }
  },
  template: `
    <SSelect
      v-model="innerValue"
      :clearable="clearable"
      :disabled="disabled"
      :filterable="filterable"
    >
      <SOption value="1" label="Apple" />
      <SOption value="2" label="Banana" />
      <SOption value="3" label="Cherry" />
    </SSelect>
  `,
  data() {
    return { innerValue: this.value };
  },
  watch: {
    value(val: string) {
      this.innerValue = val;
    }
  }
};

describe('SSelect', () => {
  it('shows the placeholder and opens the dropdown', async () => {
    const wrapper = mount(Parent);

    expect(wrapper.find('.sw-select__placeholder').text()).toBe('请选择');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(false);

    await wrapper.find('.sw-select__wrapper').trigger('click');

    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(true);
    expect(wrapper.findAll('.sw-option')).toHaveLength(3);
  });

  it('selects an option and emits the value', async () => {
    const wrapper = mount(Parent);

    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.findAll('.sw-option').at(1).trigger('click');

    const select = wrapper.findComponent(SSelect);
    expect(select.emitted('update:modelValue')).toEqual([['2']]);
    expect(select.emitted('change')).toEqual([['2']]);
    expect(wrapper.find('.sw-select__label').text()).toBe('Banana');
  });

  it('filters the options with the filter input', async () => {
    const wrapper = mount(Parent, { propsData: { filterable: true } });

    await wrapper.find('.sw-select__wrapper').trigger('click');
    const filter = wrapper.find('.sw-select__filter-input');
    expect(filter.exists()).toBe(true);

    await filter.setValue('an');

    expect(wrapper.findAll('.sw-option')).toHaveLength(1);
    expect(wrapper.find('.sw-option').text()).toBe('Banana');
  });

  it('emits focus and blur', async () => {
    const wrapper = mount(Parent, { propsData: { filterable: true } });
    const select = wrapper.findComponent(SSelect);

    await wrapper.find('.sw-select__wrapper').trigger('click');
    const filter = wrapper.find('.sw-select__filter-input');
    filter.element.dispatchEvent(new Event('focus'));
    filter.element.dispatchEvent(new Event('blur'));
    await wrapper.vm.$nextTick();

    expect(select.emitted('focus')).toBeTruthy();
    expect(select.emitted('blur')).toBeTruthy();
  });

  it('does not open when it is disabled', async () => {
    const wrapper = mount(Parent, { propsData: { disabled: true } });

    await wrapper.find('.sw-select__wrapper').trigger('click');

    expect(wrapper.classes()).toContain('sw-select--disabled');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(false);
  });

  it('clears the value', async () => {
    const wrapper = mount(Parent, {
      propsData: { value: '1', clearable: true }
    });
    const select = wrapper.findComponent(SSelect);

    expect(wrapper.find('.sw-select__clear').exists()).toBe(true);

    await wrapper.find('.sw-select__clear').trigger('click');

    expect(select.emitted('clear')).toBeTruthy();
    expect(select.emitted('update:modelValue')).toEqual([['']]);
  });
});

describe('SOption', () => {
  it('is active when its value is selected', async () => {
    const wrapper = mount(Parent, { propsData: { value: '2' } });

    await wrapper.find('.sw-select__wrapper').trigger('click');

    const options = wrapper.findAll('.sw-option');
    expect(options.at(1).classes()).toContain('sw-option--active');
    expect(options.at(0).classes()).not.toContain('sw-option--active');
  });

  it('is disabled when the option itself is disabled', async () => {
    const DisabledParent = {
      components: { SSelect, SOption },
      template: `
        <SSelect>
          <SOption value="1" label="Apple" disabled />
          <SOption value="2" label="Banana" />
        </SSelect>
      `
    };
    const wrapper = mount(DisabledParent);

    await wrapper.find('.sw-select__wrapper').trigger('click');

    const options = wrapper.findAll('.sw-option');
    expect(options.at(0).classes()).toContain('sw-option--disabled');
    expect(options.at(1).classes()).not.toContain('sw-option--disabled');
  });
});
