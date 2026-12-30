<script lang="ts">
import Vue from 'vue';

interface SelectProps {
  modelValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  clearable?: boolean;
  filterable?: boolean;
  size?: 'large' | 'middle' | 'small' | 'mini';
}

export interface SelectOption {
  value: string | number;
  label: string;
}

export default Vue.extend({
  name: 'SSelect',
  // Vue 2 binds `v-model` to the `value` prop and the `input` event by
  // default. The components of this library use the API of Vue 3, so the
  // binding is declared explicitly here.
  model: {
    prop: 'modelValue',
    event: 'update:modelValue'
  },
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    placeholder: {
      type: String,
      default: '请选择'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    clearable: {
      type: Boolean,
      default: false
    },
    filterable: {
      type: Boolean,
      default: false
    },
    filterPlaceholder: {
      type: String,
      default: '请输入关键字'
    },
    size: {
      type: String,
      default: 'middle',
      validator: (val: string) => ['large', 'middle', 'small', 'mini'].includes(val)
    }
  },
  data() {
    return {
      visible: false as boolean,
      filterText: '' as string,
      selectedLabel: '' as string,
      options: [] as SelectOption[]
    };
  },
  computed: {
    isDisabled(): boolean {
      return this.disabled;
    },
    displayValue(): string {
      if (this.filterText) return this.filterText;
      return this.selectedLabel || (this.modelValue as string) || '';
    },
    showClear(): boolean {
      return this.clearable && !!this.modelValue && !this.disabled;
    }
  },
  watch: {
    modelValue() {
      this.syncSelectedLabel();
    },
    visible(val: boolean) {
      if (val && this.filterable) {
        this.$nextTick(() => {
          (this.$refs.filterInput as HTMLInputElement | undefined)?.focus();
        });
      }
    }
  },
  provide() {
    // Vue 2 evaluates `provide()` exactly once, so every piece of state that
    // can change at runtime is exposed as a getter.
    return {
      select: {
        props: this.$props,
        visible: () => this.visible,
        filterText: () => this.filterText,
        selectedLabel: () => this.selectedLabel,
        handleOptionClick: (value: string | number, label: string) =>
          this.handleOptionClick(value, label),
        registerOption: (value: string | number, label: string) =>
          this.registerOption(value, label),
        unregisterOption: (value: string | number) => this.unregisterOption(value)
      }
    };
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
    // Options register themselves while they are created, so the label of the
    // currently selected value can only be resolved once mounting is done.
    this.syncSelectedLabel();
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    findLabel(value: string | number): string {
      const found = this.options.find(item => item.value === value);
      return found ? found.label : '';
    },
    syncSelectedLabel() {
      const label = this.findLabel(this.modelValue);
      if (label) {
        this.selectedLabel = label;
      }
    },
    registerOption(value: string | number, label: string) {
      const index = this.options.findIndex(item => item.value === value);
      if (index > -1) {
        this.options.splice(index, 1, { value, label });
      } else {
        this.options.push({ value, label });
      }
    },
    unregisterOption(value: string | number) {
      const index = this.options.findIndex(item => item.value === value);
      if (index > -1) {
        this.options.splice(index, 1);
      }
    },
    handleOptionClick(value: string | number, label: string) {
      this.$emit('update:modelValue', value);
      this.$emit('change', value);
      this.selectedLabel = label;
      this.visible = false;
      this.filterText = '';
    },
    toggle() {
      if (this.disabled) return;
      this.visible = !this.visible;
      this.$emit('visibleChange', this.visible);
    },
    handleFilterInput(e: Event) {
      const target = e.target as HTMLInputElement;
      this.filterText = target.value;
    },
    handleFocus() {
      // When the component is filterable the filter input reports the focus
      // events instead, so that they are not emitted twice.
      if (this.filterable) return;
      this.$emit('focus');
    },
    handleBlur() {
      if (this.filterable) return;
      this.$emit('blur');
    },
    handleFilterFocus() {
      this.$emit('focus');
    },
    handleFilterBlur() {
      this.$emit('blur');
    },
    handleClear(e: Event) {
      e.stopPropagation();
      this.$emit('update:modelValue', '');
      this.$emit('clear');
      this.selectedLabel = '';
    },
    handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      const selectEl = this.$el as HTMLElement;
      if (this.visible && !selectEl.contains(target)) {
        this.visible = false;
        this.$emit('visibleChange', false);
      }
    }
  }
});
</script>

<template>
  <div
    class="sw-select"
    :class="[`sw-select--${size}`, { 'sw-select--disabled': disabled, 'sw-select--open': visible }]"
  >
    <div
      class="sw-select__wrapper"
      tabindex="0"
      @click="toggle"
      @focus="handleFocus"
      @blur="handleBlur"
    >
      <span class="sw-select__value">
        <slot v-if="$slots.prefix" name="prefix" />
        <span
          v-else
          class="sw-select__placeholder"
          :class="{ 'sw-select__placeholder--hidden': selectedLabel || modelValue }"
        >
          {{ placeholder }}
        </span>
        <span v-if="selectedLabel" class="sw-select__label">{{ selectedLabel }}</span>
      </span>
      <span class="sw-select__suffix">
        <span v-if="showClear" class="sw-select__clear" @click="handleClear">
          <i class="sw-icon sw-icon-circle-close" />
        </span>
        <span v-else class="sw-select__arrow" :class="{ 'sw-select__arrow--open': visible }">
          <i class="sw-icon sw-icon-arrow-down" />
        </span>
      </span>
    </div>
    <transition name="sw-select">
      <div v-if="visible" class="sw-select__dropdown">
        <div v-if="filterable" class="sw-select__filter" @click.stop>
          <input
            ref="filterInput"
            class="sw-select__filter-input"
            type="text"
            :value="filterText"
            :placeholder="filterPlaceholder"
            @input="handleFilterInput"
            @focus="handleFilterFocus"
            @blur="handleFilterBlur"
          />
        </div>
        <slot />
      </div>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/select.scss';
</style>
