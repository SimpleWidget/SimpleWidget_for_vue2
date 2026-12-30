<script lang="ts">
import Vue from 'vue';

interface CheckboxGroupProps {
  modelValue?: string[];
  disabled?: boolean;
}

export default Vue.extend({
  name: 'SCheckboxGroup',
  // Vue 2 binds `v-model` to the `value` prop and the `input` event by
  // default. The components of this library use the API of Vue 3, so the
  // binding is declared explicitly here.
  model: {
    prop: 'modelValue',
    event: 'update:modelValue'
  },
  props: {
    modelValue: {
      type: Array as () => string[],
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      localValue: [...(this.modelValue || [])] as string[]
    };
  },
  watch: {
    modelValue(val: string[]) {
      this.localValue = [...(val || [])];
    }
  },
  methods: {
    setChange(val: string[]) {
      this.localValue = val;
      this.$emit('update:modelValue', val);
      this.$emit('change', val);
    }
  },
  provide(): any {
    // The group instance itself is provided so that the children always read
    // the *live* internal state instead of a snapshot taken at creation time.
    return {
      checkboxGroup: this
    };
  }
});
</script>

<template>
  <div class="sw-checkbox-group">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/checkbox.scss';
</style>
