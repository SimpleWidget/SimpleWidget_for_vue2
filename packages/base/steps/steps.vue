<script lang="ts">
import Vue from 'vue';

interface StepsProps {
  current?: number;
}

export default Vue.extend({
  name: 'SSteps',
  props: {
    current: {
      type: Number,
      default: 1
    }
  },
  data() {
    return {
      itemCount: 0,
      itemIndexes: {} as Record<string, number>
    };
  },
  methods: {
    /**
     * Register a step item and return its (1 based) position in the list.
     * Vue 3 uses the very same mechanism to number the steps.
     */
    registerItem(instanceId: string): number {
      const index = this.itemCount++;
      this.$set(this.itemIndexes, instanceId, index);
      return index;
    },
    getItemIndex(instanceId: string): number {
      const index = this.itemIndexes[instanceId];
      return index === undefined ? 0 : index;
    }
  },
  provide(): object {
    // Vue 2 evaluates `provide()` exactly once, so the current step is exposed
    // as a getter.
    return {
      steps: {
        current: () => this.current,
        registerItem: (instanceId: string) => this.registerItem(instanceId),
        getItemIndex: (instanceId: string) => this.getItemIndex(instanceId)
      }
    };
  }
});
</script>

<template>
  <div class="sw-steps">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/steps.scss';
</style>
