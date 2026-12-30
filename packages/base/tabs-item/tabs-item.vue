<script lang="ts">
import Vue from 'vue';

interface TabsItemProps {
  label: string;
  name?: string | number;
}

export default Vue.extend({
  name: 'STabsItem',
  props: {
    label: {
      type: String,
      required: true
    },
    name: {
      type: [String, Number],
      default: 0
    }
  },
  inject: {
    activeName: {
      default: null
    },
    changeTab: {
      default: null
    }
  },
  computed: {
    isActive(): boolean {
      const active = (this as any).activeName;
      return typeof active === 'function' ? active() === this.name : false;
    }
  },
  methods: {
    handleClick() {
      const changeTab = (this as any).changeTab;
      if (typeof changeTab === 'function') {
        changeTab(this.name);
      }
    }
  }
});
</script>

<template>
  <!--
    Vue 2 requires a single root element, so the navigation item and the panel
    are wrapped. The wrapper uses `display: contents`, the layout of the
    navigation is therefore not changed.
  -->
  <div class="sw-tabs__wrapper">
    <div
      :class="['sw-tabs__nav-item', { 'sw-tabs__nav-item--active': isActive }]"
      @click="handleClick"
    >
      {{ label }}
    </div>
    <div v-if="isActive" class="sw-tabs__panel sw-tabs__panel--active">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/tabs.scss';
</style>
