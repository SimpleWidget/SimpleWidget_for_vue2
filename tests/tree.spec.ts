import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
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

  it('emits toggle with the key and the new state', async () => {
    const wrapper = mount(STree, { propsData: { data } });

    await wrapper.find('.sw-tree__arrow').trigger('click');

    expect(wrapper.emitted('toggle')).toEqual([['Parent', true]]);

    await wrapper.find('.sw-tree__arrow').trigger('click');

    expect(wrapper.emitted('toggle')).toEqual([
      ['Parent', true],
      ['Parent', false]
    ]);
  });

  it('emits update:expandedKeys when a node is toggled', async () => {
    const wrapper = mount(STree, { propsData: { data } });

    await wrapper.find('.sw-tree__arrow').trigger('click');

    expect(wrapper.emitted('update:expandedKeys')).toEqual([[['Parent']]]);
  });

  it('expands the nodes of the expandedKeys prop', async () => {
    const wrapper = mount(STree, {
      propsData: { data, expandedKeys: ['Parent'] }
    });
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('expands the nodes of the defaultExpandedKeys prop', async () => {
    const wrapper = mount(STree, {
      propsData: { data, defaultExpandedKeys: ['Parent'] }
    });
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('follows the expandedKeys prop when it changes', async () => {
    const wrapper = mount(STree, {
      propsData: { data, expandedKeys: [] }
    });

    await wrapper.setProps({ expandedKeys: ['Parent'] });
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-tree__children').exists()).toBe(true);
  });

  it('renders a real checkbox and emits check with the node and the state', async () => {
    const wrapper = mount(STree, {
      propsData: { data, showCheckbox: true }
    });

    const checkboxes = wrapper.findAll('.sw-tree__checkbox-input');
    expect(checkboxes).toHaveLength(2);
    expect(checkboxes.at(0).element.tagName).toBe('INPUT');

    await checkboxes.at(0).setChecked();

    expect(wrapper.emitted('check')).toBeTruthy();
    const [node, checked] = wrapper.emitted('check')![0] as [
      { label: string },
      boolean
    ];
    expect(node.label).toBe('Parent');
    expect(checked).toBe(true);
  });

  it('does not have an onCheck prop any more', () => {
    const wrapper = mount(STree, { propsData: { data } });

    expect((wrapper.vm.$options.props as Record<string, unknown>).onCheck).toBeUndefined();
  });

  it('emits update:checkedKeys when a node is checked', async () => {
    const wrapper = mount(STree, {
      propsData: { data, showCheckbox: true }
    });

    await wrapper.findAll('.sw-tree__checkbox-input').at(0).setChecked();

    expect(wrapper.emitted('update:checkedKeys')).toEqual([
      [['Parent', 'Child']]
    ]);
  });

  it('checks the descendants of a node', async () => {
    const nested = [
      {
        label: 'Parent',
        children: [{ label: 'Child', children: [{ label: 'Grandchild' }] }]
      }
    ];
    const wrapper = mount(STree, {
      propsData: { data: nested, showCheckbox: true }
    });

    await wrapper.findAll('.sw-tree__checkbox-input').at(0).setChecked();

    expect(wrapper.emitted('update:checkedKeys')).toEqual([
      [['Parent', 'Child', 'Grandchild']]
    ]);
  });

  it('unchecks the descendants of a node', async () => {
    const nested = [
      {
        label: 'Parent',
        children: [{ label: 'Child' }]
      }
    ];
    const wrapper = mount(STree, {
      propsData: { data: nested, showCheckbox: true, checkedKeys: ['Parent', 'Child'] }
    });

    await wrapper.findAll('.sw-tree__checkbox-input').at(0).setChecked(false);

    expect(wrapper.emitted('update:checkedKeys')).toEqual([[[]]]);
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

  it('marks the nodes of the defaultCheckedKeys prop', () => {
    const wrapper = mount(STree, {
      propsData: { data, showCheckbox: true, defaultCheckedKeys: ['Other'] }
    });

    const checkboxes = wrapper.findAll('.sw-tree__checkbox-input');
    expect((checkboxes.at(1).element as HTMLInputElement).checked).toBe(true);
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

  it('bubbles the toggle event up to the tree', async () => {
    const wrapper = mount(Parent);

    await wrapper.find('.sw-tree__arrow').trigger('click');

    const tree = wrapper.findComponent(STree);
    expect(tree.emitted('toggle')).toEqual([['Parent', true]]);
    expect(tree.emitted('update:expandedKeys')).toEqual([[['Parent']]]);
  });

  it('reports the checked node and the checked keys', async () => {
    const CheckboxParent = {
      components: { STree, STreeNode },
      template: `
        <STree show-checkbox>
          <STreeNode label="Parent">
            <STreeNode label="Child" />
          </STreeNode>
        </STree>
      `
    };
    const wrapper = mount(CheckboxParent);

    await wrapper.find('.sw-tree__checkbox-input').setChecked();

    const tree = wrapper.findComponent(STree);
    const [node, checked] = tree.emitted('check')![0] as [
      { label: string },
      boolean
    ];
    expect(node.label).toBe('Parent');
    expect(checked).toBe(true);
    expect(tree.emitted('update:checkedKeys')).toEqual([[['Parent']]]);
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
