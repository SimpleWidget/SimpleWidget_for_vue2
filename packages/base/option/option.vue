<script lang="ts">
import Vue from 'vue';

interface OptionProps {
  value?: string | number;
  label?: string;
  disabled?: boolean;
}

export default Vue.extend({
  name: 'SOption',
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  inject: {
    select: {
      default: null
    }
  },
  computed: {
    displayLabel(): string {
      return this.label || (this.value as string)?.toString() || '';
    },
    isActive(): boolean {
      const select = (this as any).select;
      return select?.props?.modelValue === this.value;
    },
    isDisabled(): boolean {
      const select = (this as any).select;
      return this.disabled || !!(select?.props?.disabled);
    },
    isFiltered(): boolean {
      const select = (this as any).select;
      const filterText =
        typeof select?.filterText === 'function' ? select.filterText() : '';
      if (!filterText) return true;
      return this.displayLabel.toLowerCase().includes(filterText.toLowerCase());
    }
  },
  created() {
    const select = (this as any).select;
    if (typeof select?.registerOption === 'function') {
      select.registerOption(this.value, this.displayLabel);
    }
  },
  beforeDestroy() {
    const select = (this as any).select;
    if (typeof select?.unregisterOption === 'function') {
      select.unregisterOption(this.value);
    }
  },
  methods: {
    handleClick() {
      if (this.isDisabled) return;
      const select = (this as any).select;
      if (typeof select?.handleOptionClick === 'function') {
        select.handleOptionClick(this.value, this.displayLabel);
      }
    }
  }
});
</script>

<template>
  <div
    v-if="isFiltered"
    class="sw-option"
    :class="{
      'sw-option--active': isActive,
      'sw-option--disabled': isDisabled,
    }"
    @click="handleClick"
  >
    <slot>{{ displayLabel }}</slot>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/option.scss';
</style>
