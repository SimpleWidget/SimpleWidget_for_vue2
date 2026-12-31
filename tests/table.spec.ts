import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import STable from '../packages/base/table/table.vue';

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age' }
];

const data = [
  { name: 'Ada', age: 36 },
  { name: 'Linus', age: 54 }
];

describe('STable', () => {
  it('renders the header and the rows', () => {
    const wrapper = mount(STable, { propsData: { data, columns } });

    const headers = wrapper.findAll('.sw-table__th');
    expect(headers).toHaveLength(2);
    expect(headers.at(0).text()).toBe('Name');

    const rows = wrapper.findAll('.sw-table__row');
    expect(rows).toHaveLength(2);
    expect(rows.at(0).text()).toContain('Ada');
  });

  it('applies the border, stripe and hover classes', () => {
    const wrapper = mount(STable, {
      propsData: { data, columns, border: true, stripe: true, hover: true }
    });

    expect(wrapper.classes()).toContain('sw-table--border');
    expect(wrapper.classes()).toContain('sw-table--stripe');
    expect(wrapper.classes()).toContain('sw-table--hover');
  });

  it('selects the rows', async () => {
    const wrapper = mount(STable, { propsData: { data, columns, select: true } });

    const checkboxes = wrapper.findAll('tbody input[type="checkbox"]');
    expect(checkboxes).toHaveLength(2);

    await checkboxes.at(1).setChecked();

    expect(wrapper.emitted('select')).toBeTruthy();
    expect(wrapper.emitted('select')![0][0]).toHaveLength(1);
    expect(wrapper.findAll('.sw-table__row').at(1).classes()).toContain(
      'sw-table__row--selected'
    );
  });

  it('renders the index column', () => {
    const wrapper = mount(STable, {
      propsData: { data, columns, num: true }
    });

    expect(wrapper.find('.sw-table__td--num').exists()).toBe(true);
    expect(wrapper.find('.sw-table__td--num').text()).toBe('1');
  });

  it('renders the empty state', () => {
    const wrapper = mount(STable, { propsData: { data: [], columns } });

    expect(wrapper.find('.sw-table__empty').exists()).toBe(true);
  });
});
