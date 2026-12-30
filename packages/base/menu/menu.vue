<script lang="ts">
import Vue from 'vue';

interface MenuProps {
  mode?: 'horizontal' | 'vertical';
  defaultActive?: string;
}

export default Vue.extend({
  name: 'SMenu',
  props: {
    mode: {
      type: String,
      default: 'vertical',
      validator: (val: string) => ['horizontal', 'vertical'].includes(val)
    },
    defaultActive: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      activeIndex: this.defaultActive
    };
  },
  watch: {
    defaultActive(val: string) {
      this.activeIndex = val;
    }
  },
  provide(): object {
    // Vue 2 evaluates `provide()` exactly once, so the active index is exposed
    // as a getter to keep it in sync with the component state.
    return {
      menu: {
        activeIndex: () => this.activeIndex,
        handleSelect: (index: string) => {
          this.activeIndex = index;
          this.$emit('select', index);
        }
      }
    };
  }
});
</script>

<template>
  <div class="sw-menu" :class="'sw-menu--' + mode">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/menu.scss';
</style>
