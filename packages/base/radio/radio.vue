<script lang="ts">
import Vue from 'vue';

interface RadioProps {
  modelValue?: string | number;
  label?: string | number;
  disabled?: boolean;
  border?: boolean;
}

export default Vue.extend({
  name: 'SRadio',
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
    label: {
      type: [String, Number],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    border: {
      type: Boolean,
      default: false
    }
  },
  inject: {
    radioGroup: {
      default: null
    }
  },
  computed: {
    parentInject(): any {
      return (this as any).radioGroup || null;
    },
    /**
     * The value of the group this radio belongs to. The group keeps its own
     * internal state, so the live value has to be read from the group instead
     * of from its (possibly missing) `modelValue` prop.
     */
    keyword(): string | number {
      const group = this.parentInject;
      if (group) {
        const value =
          group.localValue !== undefined ? group.localValue : group.modelValue;
        return value === undefined ? (this.modelValue as string | number) : value;
      }
      return this.modelValue as string | number;
    },
    isActive(): boolean {
      return this.keyword === this.label;
    },
    isDisabled(): boolean {
      return this.disabled || !!(this.parentInject?.disabled);
    },
    getClasses(): object {
      return {
        'sw-radio--checked': this.isActive,
        'sw-radio--disabled': this.isDisabled,
        'sw-radio--border': this.border,
      };
    }
  },
  methods: {
    handleChange(e: Event) {
      const target = e.target as HTMLInputElement;
      if (target.checked) {
        if (this.parentInject) {
          this.parentInject.setChange(this.label);
        }
        this.$emit('update:modelValue', this.label);
        this.$emit('change', this.label);
      }
    },
  }
});
</script>

<template>
  <label class="sw-radio" :class="getClasses">
    <input
      type="radio"
      class="sw-radio__input"
      :value="label"
      :checked="isActive"
      :disabled="isDisabled"
      @change="handleChange"
    />
    <span class="sw-radio__box" />
    <span class="sw-radio__text">
      <slot />
      <template v-if="!$slots.default">{{ label }}</template>
    </span>
  </label>
</template>

<style lang="scss" scoped>
@import '../../../theme/radio.scss';
</style>
