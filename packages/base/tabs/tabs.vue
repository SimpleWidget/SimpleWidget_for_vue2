<script lang="ts">
import Vue from 'vue';

interface TabsProps {
  modelValue?: string | number;
}

export default Vue.extend({
  name: 'STabs',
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
      default: 0
    }
  },
  data() {
    return {
      activeName: this.modelValue
    };
  },
  computed: {
    currentValue(): string | number {
      return this.activeName;
    }
  },
  watch: {
    modelValue(val: string | number) {
      this.activeName = val;
    }
  },
  methods: {
    changeTab(name: string | number) {
      this.activeName = name;
      this.$emit('update:modelValue', name);
      this.$emit('change', name);
    }
  },
  provide(): any {
    // Vue 2 evaluates `provide()` exactly once, so anything that has to stay in
    // sync with the component state must be exposed as a getter.
    return {
      activeName: () => this.activeName,
      changeTab: (name: string | number) => this.changeTab(name)
    };
  }
});
</script>

<template>
  <div class="sw-tabs">
    <div class="sw-tabs__head">
      <slot name="header" />
    </div>
    <div class="sw-tabs__body">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/tabs.scss';
</style>
