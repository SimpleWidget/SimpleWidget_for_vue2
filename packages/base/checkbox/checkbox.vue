<script lang="ts">
import Vue from 'vue';

interface CheckboxProps {
  modelValue?: boolean | string[];
  label?: string | number | boolean;
  disabled?: boolean;
  border?: boolean;
  showLabel?: boolean;
}

export default Vue.extend({
  name: 'SCheckbox',
  // Vue 2 binds `v-model` to the `value` prop and the `input` event by
  // default. The components of this library use the API of Vue 3, so the
  // binding is declared explicitly here.
  model: {
    prop: 'modelValue',
    event: 'update:modelValue'
  },
  props: {
    modelValue: {
      type: [Boolean, Array],
      default: false
    },
    label: {
      type: [String, Number, Boolean],
      default: undefined
    },
    disabled: {
      type: Boolean,
      default: false
    },
    border: {
      type: Boolean,
      default: false
    },
    showLabel: {
      type: Boolean,
      default: true
    }
  },
  inject: {
    checkboxGroup: {
      default: null
    }
  },
  computed: {
    parentInject(): any {
      return (this as any).checkboxGroup || null;
    },
    /**
     * The value of the group this checkbox belongs to. The group keeps its own
     * internal state, so the live value has to be read from the group instead
     * of from its (possibly missing) `modelValue` prop.
     */
    keyword(): boolean | string[] {
      const group = this.parentInject;
      if (group) {
        const value =
          group.localValue !== undefined ? group.localValue : group.modelValue;
        return value === undefined ? (this.modelValue as boolean | string[]) : value;
      }
      return this.modelValue as boolean | string[];
    },
    isActive(): boolean {
      const value = this.keyword;
      if (Array.isArray(value)) {
        return value.includes(this.label as never);
      }
      return Boolean(value);
    },
    isDisabled(): boolean {
      return this.disabled || !!(this.parentInject?.disabled);
    },
    getClasses(): object {
      return {
        'sw-checkbox--checked': this.isActive,
        'sw-checkbox--disabled': this.isDisabled,
        'sw-checkbox--border': this.border,
      };
    }
  },
  methods: {
    handleChange(e: Event) {
      const target = e.target as HTMLInputElement;
      if (this.parentInject) {
        const arr = [...(Array.isArray(this.keyword) ? this.keyword as string[] : [])];
        if (target.checked) {
          arr.push(this.label as string);
        } else {
          const idx = arr.indexOf(this.label as never);
          if (idx > -1) arr.splice(idx, 1);
        }
        this.parentInject.setChange(arr);
        this.$emit('update:modelValue', arr);
        this.$emit('change', arr);
      } else {
        this.$emit('update:modelValue', target.checked);
        this.$emit('change', target.checked);
      }
    },
  }
});
</script>

<template>
  <label class="sw-checkbox" :class="getClasses">
    <input
      type="checkbox"
      class="sw-checkbox__input"
      :value="label"
      :checked="isActive"
      :disabled="isDisabled"
      @change="handleChange"
    />
    <span class="sw-checkbox__box" />
    <span class="sw-checkbox__text">
      <slot />
      <template v-if="!$slots.default && showLabel">{{ label }}</template>
    </span>
  </label>
</template>

<style lang="scss" scoped>
@import '../../../theme/checkbox.scss';
</style>
