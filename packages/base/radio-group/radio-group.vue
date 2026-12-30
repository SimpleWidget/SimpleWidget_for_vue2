<script lang="ts">
import Vue from 'vue';

interface RadioGroupProps {
  modelValue?: string | number;
  disabled?: boolean;
}

export default Vue.extend({
  name: 'SRadioGroup',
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
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      localValue: this.modelValue
    };
  },
  watch: {
    modelValue(val: string | number) {
      this.localValue = val;
    }
  },
  methods: {
    setChange(val: string | number) {
      this.localValue = val;
      this.$emit('update:modelValue', val);
      this.$emit('change', val);
    }
  },
  provide(): any {
    // The group instance itself is provided so that the children always read
    // the *live* internal state instead of a snapshot taken at creation time.
    return {
      radioGroup: this
    };
  }
});
</script>

<template>
  <div class="sw-radio-group">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/radio.scss';
</style>
