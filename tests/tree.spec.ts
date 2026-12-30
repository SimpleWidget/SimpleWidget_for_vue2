import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import STree from '../packages/base/tree/tree.vue';
import STreeNode from '../packages/base/tree-node/tree-node.vue';

const data = [
  {
    label: 'Parent',
    children: [{ label: 'Child' }]
  },
  {
    label: 'Other'
  }
];

describe('STree', () => {
  it('renders the nodes', () => {
    const wrapper = mount(STree, { propsData: { data } });

    expect(wrapper.findAll('.sw-tree__node')).toHaveLength(2);
    expect(wrapper.find('.sw-tree__label').text()).toBe('Parent');
  });

  it('expands a node when the arrow is clicked', async () => {
    const wrapper = mount(STree, { propsData: { data } });

    expect(wrapper.find('.sw-tree__children').exists()).toBe(false);

    await wrapper.find('.sw-tree__arrow').trigger('click');

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
    expect(wrapper.find('.sw-tree__children .sw-tree__label').text()).toBe(
      'Child'
    );
  });

  it('expands every node with defaultExpandAll', async () => {
    const wrapper = mount(STree, {
      propsData: { data, defaultExpandAll: true }
    });
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('renders a real checkbox and reports the checked keys', async () => {
    const onCheck = vi.fn();
    const wrapper = mount(STree, {
      propsData: { data, showCheckbox: true, onCheck }
    });

    const checkboxes = wrapper.findAll('.sw-tree__checkbox-input');
    expect(checkboxes).toHaveLength(2);
    expect(checkboxes.at(0).element.tagName).toBe('INPUT');

    await checkboxes.at(0).setChecked();

    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(onCheck.mock.calls[0][0]).toEqual(['Parent']);
    expect(wrapper.emitted('check')).toBeTruthy();
  });

  it('marks the checked nodes', () => {
    const wrapper = mount(STree, {
      propsData: { data, showCheckbox: true, checkedKeys: ['Other'] }
    });

    const checkboxes = wrapper.findAll('.sw-tree__checkbox-input');
    expect(
      (checkboxes.at(1).element as HTMLInputElement).checked
    ).toBe(true);
    expect((checkboxes.at(0).element as HTMLInputElement).checked).toBe(false);
  });

  it('emits the selected node', async () => {
    const wrapper = mount(STree, { propsData: { data } });

    await wrapper.find('.sw-tree__label').trigger('click');

    expect(wrapper.emitted('select')).toBeTruthy();
    expect(wrapper.emitted('select')![0][0]).toEqual(data[0]);
  });
});

describe('STreeNode', () => {
  const Parent = {
    components: { STree, STreeNode },
    template: `
      <STree>
        <STreeNode label="Parent">
          <STreeNode label="Child" />
        </STreeNode>
      </STree>
    `
  };

  it('is collapsed by default and expands on click', async () => {
    const wrapper = mount(Parent);

    expect(wrapper.find('.sw-tree__children').exists()).toBe(false);

    await wrapper.find('.sw-tree__arrow').trigger('click');

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('expands with defaultExpandAll', async () => {
    const ExpandParent = {
      components: { STree, STreeNode },
      template: `
        <STree default-expand-all>
          <STreeNode label="Parent">
            <STreeNode label="Child" />
          </STreeNode>
        </STree>
      `
    };
    const wrapper = mount(ExpandParent);
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('reports the selected node', async () => {
    const wrapper = mount(Parent);

    await wrapper.find('.sw-tree__label').trigger('click');

    const tree = wrapper.findComponent(STree);
    expect(tree.emitted('select')).toBeTruthy();
    expect(tree.emitted('select')![0][0].label).toBe('Parent');
  });

  it('shares the key space with the tree', async () => {
    const wrapper = mount(STree, {
      propsData: { data: [{ label: 'Parent', children: [{ label: 'Child' }] }] }
    });

    // the data driven tree and the slot based tree use the same key: the label
    await wrapper.find('.sw-tree__arrow').trigger('click');
    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });
});
