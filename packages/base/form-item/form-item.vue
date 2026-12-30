<script lang="ts">
import Vue from 'vue';

interface FormItemProps {
  label?: string;
  prop?: string;
}

export default Vue.extend({
  name: 'SFormItem',
  props: {
    label: {
      type: String,
      default: ''
    },
    prop: {
      type: String,
      default: ''
    }
  },
  inject: {
    form: {
      default: null
    }
  },
  computed: {
    labelWidth(): string {
      const form = (this as any).form;
      const width = typeof form?.labelWidth === 'function' ? form.labelWidth() : form?.labelWidth;
      if (width) {
        return typeof width === 'number' ? `${width}px` : width;
      }
      return '80px';
    },
    labelPosition(): string {
      const form = (this as any).form;
      const position = typeof form?.labelPosition === 'function' ? form.labelPosition() : form?.labelPosition;
      return position || 'left';
    }
  }
});
</script>

<template>
  <div class="sw-form__item">
    <label v-if="label" class="sw-form__item-label" :style="{ width: labelWidth }">
      {{ label }}
    </label>
    <div class="sw-form__item-control">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/form.scss';
</style>
