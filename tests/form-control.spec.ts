import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import SCheckbox from '../packages/base/checkbox/checkbox.vue';
import SCheckboxGroup from '../packages/base/checkbox-group/checkbox-group.vue';
import SRadio from '../packages/base/radio/radio.vue';
import SRadioGroup from '../packages/base/radio-group/radio-group.vue';
import SSwitch from '../packages/base/switch/switch.vue';

describe('SCheckbox', () => {
  it('is checked when the model value is true', () => {
    const wrapper = mount(SCheckbox, { propsData: { modelValue: true } });

    expect(
      (wrapper.find('.sw-checkbox__input').element as HTMLInputElement).checked
    ).toBe(true);
    expect(wrapper.classes()).toContain('sw-checkbox--checked');
  });

  it('emits update:modelValue and change', async () => {
    const wrapper = mount(SCheckbox);

    await wrapper.find('.sw-checkbox__input').setChecked();

    expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
    expect(wrapper.emitted('change')).toEqual([[true]]);
  });

  it('is disabled', () => {
    const wrapper = mount(SCheckbox, { propsData: { disabled: true } });

    expect(wrapper.classes()).toContain('sw-checkbox--disabled');
    expect(wrapper.find('.sw-checkbox__input').attributes('disabled')).toBe(
      'disabled'
    );
  });
});

describe('SCheckboxGroup', () => {
  const Parent = {
    components: { SCheckboxGroup, SCheckbox },
    template: `
      <SCheckboxGroup>
        <SCheckbox label="a" />
        <SCheckbox label="b" />
      </SCheckboxGroup>
    `
  };

  it('renders the checked box even without a v-model', async () => {
    const wrapper = mount(Parent);
    const group = wrapper.findComponent(SCheckboxGroup);

    await wrapper.findAll('.sw-checkbox__input').at(0).setChecked();

    expect(group.emitted('update:modelValue')![0][0]).toEqual(['a']);
    expect(group.emitted('change')![0][0]).toEqual(['a']);
    expect(wrapper.findAll('.sw-checkbox').at(0).classes()).toContain(
      'sw-checkbox--checked'
    );
    expect(wrapper.findAll('.sw-checkbox').at(1).classes()).not.toContain(
      'sw-checkbox--checked'
    );
  });

  it('follows the value of the group', () => {
    const ValueParent = {
      components: { SCheckboxGroup, SCheckbox },
      props: { modelValue: { type: Array, default: () => [] } },
      template: `
        <SCheckboxGroup :model-value="modelValue">
          <SCheckbox label="a" />
          <SCheckbox label="b" />
        </SCheckboxGroup>
      `
    };
    const wrapper = mount(ValueParent, { propsData: { modelValue: ['b'] } });

    expect(wrapper.findAll('.sw-checkbox').at(1).classes()).toContain(
      'sw-checkbox--checked'
    );
    expect(wrapper.findAll('.sw-checkbox').at(0).classes()).not.toContain(
      'sw-checkbox--checked'
    );
  });

  it('disables every checkbox of the group', () => {
    const DisabledParent = {
      components: { SCheckboxGroup, SCheckbox },
      props: { disabled: { type: Boolean, default: true } },
      template: `
        <SCheckboxGroup :disabled="disabled">
          <SCheckbox label="a" />
        </SCheckboxGroup>
      `
    };
    const wrapper = mount(DisabledParent);

    expect(wrapper.find('.sw-checkbox').classes()).toContain(
      'sw-checkbox--disabled'
    );
  });
});

describe('SRadio', () => {
  it('is checked when the model value matches the label', () => {
    const wrapper = mount(SRadio, {
      propsData: { modelValue: 'b', label: 'b' }
    });

    expect(
      (wrapper.find('.sw-radio__input').element as HTMLInputElement).checked
    ).toBe(true);
    expect(wrapper.classes()).toContain('sw-radio--checked');
  });

  it('emits update:modelValue and change', async () => {
    const wrapper = mount(SRadio, { propsData: { label: 'a' } });

    // `setChecked()` does not set the `checked` property of a radio input, so
    // the state is changed by hand.
    const input = wrapper.find('.sw-radio__input');
    (input.element as HTMLInputElement).checked = true;
    await input.trigger('change');

    expect(wrapper.emitted('update:modelValue')).toEqual([['a']]);
    expect(wrapper.emitted('change')).toEqual([['a']]);
  });
});

describe('SRadioGroup', () => {
  const Parent = {
    components: { SRadioGroup, SRadio },
    template: `
      <SRadioGroup>
        <SRadio label="a" />
        <SRadio label="b" />
      </SRadioGroup>
    `
  };

  it('renders the checked radio even without a v-model', async () => {
    const wrapper = mount(Parent);
    const group = wrapper.findComponent(SRadioGroup);

    const radio = wrapper.findAll('.sw-radio__input').at(1);
    (radio.element as HTMLInputElement).checked = true;
    await radio.trigger('change');

    expect(group.emitted('update:modelValue')![0][0]).toEqual('b');
    expect(group.emitted('change')![0][0]).toEqual('b');
    expect(wrapper.findAll('.sw-radio').at(1).classes()).toContain(
      'sw-radio--checked'
    );
    expect(wrapper.findAll('.sw-radio').at(0).classes()).not.toContain(
      'sw-radio--checked'
    );
  });
});

describe('SSwitch', () => {
  it('reflects the model value', () => {
    const wrapper = mount(SSwitch, { propsData: { modelValue: true } });

    expect(wrapper.classes()).toContain('sw-switch--checked');
  });

  it('toggles the value', async () => {
    const wrapper = mount(SSwitch);

    await wrapper.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
    expect(wrapper.emitted('change')).toEqual([[true]]);
  });

  it('does not toggle when it is disabled', async () => {
    const wrapper = mount(SSwitch, { propsData: { disabled: true } });

    await wrapper.trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
    expect(wrapper.classes()).toContain('sw-switch--disabled');
  });
});
