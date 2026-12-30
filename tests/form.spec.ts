import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import SForm from '../packages/base/form/form.vue';
import SFormItem from '../packages/base/form-item/form-item.vue';
import SInput from '../packages/base/input/input.vue';

const Parent = {
  components: { SForm, SFormItem, SInput },
  props: {
    model: { type: Object, default: () => ({ name: 'Ada' }) },
    labelWidth: { type: String, default: '80px' }
  },
  template: `
    <SForm :model="model" :label-width="labelWidth">
      <SFormItem label="Name">
        <SInput v-model="model.name" />
      </SFormItem>
    </SForm>
  `
};

describe('SForm', () => {
  it('provides the model to its children', () => {
    const wrapper = mount(Parent);
    const item = wrapper.findComponent(SFormItem);
    const form = (item.vm as any).form;

    expect(typeof form.model).toBe('function');
    expect(form.model()).toEqual({ name: 'Ada' });
  });

  it('provides the label width and the label position', () => {
    const wrapper = mount(Parent);
    const form = (wrapper.findComponent(SFormItem).vm as any).form;

    expect(form.labelWidth()).toBe('80px');
    expect(form.labelPosition()).toBe('left');
  });

  it('propagates a changed label width', async () => {
    const wrapper = mount(Parent);

    await wrapper.setProps({ labelWidth: '120px' });
    await wrapper.vm.$nextTick();

    const label = wrapper.find('.sw-form__item-label');
    expect((label.element as HTMLElement).style.width).toBe('120px');
  });

  it('renders the model value of the input', () => {
    const wrapper = mount(Parent);

    expect(
      (wrapper.find('.sw-input__inner').element as HTMLInputElement).value
    ).toBe('Ada');
  });

  it('emits submit', async () => {
    const wrapper = mount(Parent);

    await wrapper.find('form').trigger('submit');

    expect(wrapper.findComponent(SForm).emitted('submit')).toBeTruthy();
  });
});
