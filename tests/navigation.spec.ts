import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import STabs from '../packages/base/tabs/tabs.vue';
import STabsItem from '../packages/base/tabs-item/tabs-item.vue';
import SMenu from '../packages/base/menu/menu.vue';
import SMenuItem from '../packages/base/menu-item/menu-item.vue';
import SDropdown from '../packages/base/dropdown/dropdown.vue';
import SDropdownItem from '../packages/base/dropdown-item/dropdown-item.vue';
import SSteps from '../packages/base/steps/steps.vue';
import SStepsItem from '../packages/base/steps-item/steps-item.vue';

describe('STabs', () => {
  const Parent = {
    components: { STabs, STabsItem },
    props: { value: { type: String, default: 'first' } },
    template: `
      <STabs v-model="active">
        <div class="sw-tabs__navs">
          <STabsItem label="First" name="first" />
          <STabsItem label="Second" name="second" />
        </div>
      </STabs>
    `,
    data() {
      return { active: this.value };
    },
    watch: {
      value(val: string) {
        this.active = val;
      }
    }
  };

  it('marks the active tab', () => {
    const wrapper = mount(Parent);

    const items = wrapper.findAll('.sw-tabs__nav-item');
    expect(items.at(0).classes()).toContain('sw-tabs__nav-item--active');
    expect(items.at(1).classes()).not.toContain('sw-tabs__nav-item--active');
  });

  it('moves the highlight when another tab is clicked', async () => {
    const wrapper = mount(Parent);

    await wrapper.findAll('.sw-tabs__nav-item').at(1).trigger('click');

    const items = wrapper.findAll('.sw-tabs__nav-item');
    expect(items.at(1).classes()).toContain('sw-tabs__nav-item--active');
    expect(items.at(0).classes()).not.toContain('sw-tabs__nav-item--active');

    const tabs = wrapper.findComponent(STabs);
    expect(tabs.emitted('update:modelValue')).toEqual([['second']]);
    expect(tabs.emitted('change')).toEqual([['second']]);
  });

  it('shows the panel of the active tab only', async () => {
    const wrapper = mount(Parent);

    expect(wrapper.findAll('.sw-tabs__panel')).toHaveLength(1);

    await wrapper.findAll('.sw-tabs__nav-item').at(1).trigger('click');

    expect(wrapper.findAll('.sw-tabs__panel')).toHaveLength(1);
    expect(wrapper.find('.sw-tabs__panel').classes()).toContain(
      'sw-tabs__panel--active'
    );
  });
});

describe('SMenu', () => {
  const Parent = {
    components: { SMenu, SMenuItem },
    template: `
      <SMenu default-active="a">
        <SMenuItem index="a">A</SMenuItem>
        <SMenuItem index="b">B</SMenuItem>
      </SMenu>
    `
  };

  it('marks the active item', () => {
    const wrapper = mount(Parent);

    expect(wrapper.findAll('.sw-menu__item').at(0).classes()).toContain(
      'sw-menu__item--active'
    );
  });

  it('moves the highlight when an item is clicked', async () => {
    const wrapper = mount(Parent);

    await wrapper.findAll('.sw-menu__item').at(1).trigger('click');

    expect(wrapper.findAll('.sw-menu__item').at(1).classes()).toContain(
      'sw-menu__item--active'
    );
    expect(wrapper.findAll('.sw-menu__item').at(0).classes()).not.toContain(
      'sw-menu__item--active'
    );

    const menu = wrapper.findComponent(SMenu);
    expect(menu.emitted('select')).toEqual([['b']]);
  });

  it('does not select a disabled item', async () => {
    const DisabledParent = {
      components: { SMenu, SMenuItem },
      template: `
        <SMenu default-active="a">
          <SMenuItem index="b" disabled>B</SMenuItem>
        </SMenu>
      `
    };
    const wrapper = mount(DisabledParent);

    await wrapper.find('.sw-menu__item').trigger('click');

    expect(wrapper.findComponent(SMenu).emitted('select')).toBeFalsy();
  });
});

describe('SDropdown', () => {
  it('opens on hover and closes again', async () => {
    const wrapper = mount(SDropdown, {
      slots: { trigger: '<span class="trigger">Open</span>', default: '<span class="item">Item</span>' }
    });

    expect(wrapper.find('.sw-dropdown__menu').classes()).not.toContain(
      'sw-dropdown__menu--show'
    );

    await wrapper.trigger('mouseenter');
    expect(wrapper.classes()).toContain('sw-dropdown--show');

    await wrapper.trigger('mouseleave');
    expect(wrapper.classes()).not.toContain('sw-dropdown--show');
  });

  it('opens on click when the trigger is click', async () => {
    const wrapper = mount(SDropdown, {
      propsData: { trigger: 'click' },
      slots: { trigger: '<span class="trigger">Open</span>' }
    });

    await wrapper.find('.sw-dropdown__trigger').trigger('click');
    expect(wrapper.classes()).toContain('sw-dropdown--show');
  });
});

describe('SDropdownItem', () => {
  it('emits a click event', async () => {
    const wrapper = mount(SDropdownItem);

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('does not emit a click event when it is disabled', async () => {
    const wrapper = mount(SDropdownItem, { propsData: { disabled: true } });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeFalsy();
    expect(wrapper.classes()).toContain('sw-dropdown__item--disabled');
  });
});

describe('SSteps', () => {
  it('numbers the step items', () => {
    const Parent = {
      components: { SSteps, SStepsItem },
      template: `
        <SSteps>
          <SStepsItem title="One" />
          <SStepsItem title="Two" />
          <SStepsItem title="Three" />
        </SSteps>
      `
    };
    const wrapper = mount(Parent);

    const dots = wrapper.findAll('.sw-steps__dot');
    expect(dots).toHaveLength(3);
    expect(dots.at(0).text()).toBe('1');
    expect(dots.at(1).text()).toBe('2');
    expect(dots.at(2).text()).toBe('3');
  });

  it('derives the status from the current step', () => {
    const Parent = {
      components: { SSteps, SStepsItem },
      template: `
        <SSteps :current="2">
          <SStepsItem title="One" />
          <SStepsItem title="Two" />
          <SStepsItem title="Three" />
        </SSteps>
      `
    };
    const wrapper = mount(Parent);

    const dots = wrapper.findAll('.sw-steps__dot');
    expect(dots.at(0).classes()).toContain('sw-steps__dot--finish');
    expect(dots.at(1).classes()).toContain('sw-steps__dot--active');
    expect(dots.at(2).classes()).toContain('sw-steps__dot--wait');
  });
});
