import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import Vue from 'vue';
import SimpleWidget from '../packages/index';
import App from '../dev/src/App.vue';

Vue.use(SimpleWidget);

describe('demo application', () => {
  it('renders without errors', () => {
    const wrapper = mount(App);

    expect(wrapper.find('.sw-button').exists()).toBe(true);
    expect(wrapper.find('.sw-input').exists()).toBe(true);
    expect(wrapper.find('.sw-select').exists()).toBe(true);
    expect(wrapper.find('.sw-table').exists()).toBe(true);
    expect(wrapper.find('.sw-tabs').exists()).toBe(true);
    expect(wrapper.find('.sw-menu').exists()).toBe(true);
    expect(wrapper.find('.sw-tree').exists()).toBe(true);
    expect(wrapper.find('.sw-steps').exists()).toBe(true);
    expect(wrapper.find('.sw-pagination').exists()).toBe(true);
    expect(wrapper.find('.sw-calendar').exists()).toBe(true);
    expect(wrapper.find('.sw-count-down').exists()).toBe(true);
    expect(wrapper.find('.sw-upload').exists()).toBe(true);
    expect(wrapper.find('.sw-form').exists()).toBe(true);
    expect(wrapper.find('.sw-watermark').exists()).toBe(true);
    expect(wrapper.find('.sw-infinite-scrolling').exists()).toBe(true);
  });
});
