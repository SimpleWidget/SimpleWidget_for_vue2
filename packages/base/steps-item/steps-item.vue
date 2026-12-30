<script lang="ts">
import Vue from 'vue';

interface StepsItemProps {
  title: string;
  description?: string;
  status?: 'wait' | 'active' | 'finish' | 'error';
}

let stepsItemUid = 0;

export default Vue.extend({
  name: 'SStepsItem',
  props: {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      default: undefined,
      validator: (val: string) => ['wait', 'active', 'finish', 'error'].includes(val)
    }
  },
  inject: {
    steps: {
      default: null
    }
  },
  data() {
    return {
      instanceId: `sw-steps-item-${++stepsItemUid}`
    };
  },
  created() {
    const steps = (this as any).steps;
    if (typeof steps?.registerItem === 'function') {
      steps.registerItem(this.instanceId);
    }
  },
  computed: {
    index(): number {
      const steps = (this as any).steps;
      return typeof steps?.getItemIndex === 'function'
        ? steps.getItemIndex(this.instanceId)
        : 0;
    },
    currentStep(): number {
      const steps = (this as any).steps;
      const current =
        typeof steps?.current === 'function' ? steps.current() : steps?.current;
      return current ?? 1;
    },
    getStatus(): string {
      if (this.status === 'active') return 'active';
      if (this.status === 'finish') return 'finish';
      if (this.status === 'error') return 'error';
      // Without an explicit status the step derives it from the current step.
      const step = this.index + 1;
      if (step < this.currentStep) return 'finish';
      if (step === this.currentStep) return 'active';
      return 'wait';
    }
  }
});
</script>

<template>
  <div class="sw-steps__item">
    <div class="sw-steps__dot" :class="[`sw-steps__dot--${getStatus}`]">
      <span v-if="getStatus === 'wait'">{{ index + 1 }}</span>
      <span v-else-if="getStatus === 'finish'">✓</span>
      <span v-else-if="getStatus === 'error'">✕</span>
      <span v-else>{{ index + 1 }}</span>
    </div>
    <div class="sw-steps__content">
      <div class="sw-steps__title">{{ title }}</div>
      <div v-if="description" class="sw-steps__description">{{ description }}</div>
    </div>
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/steps.scss';
</style>
