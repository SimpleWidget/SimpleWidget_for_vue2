<script lang="ts">
import Vue from 'vue';

interface FormProps {
  model?: Record<string, any>;
  labelWidth?: string | number;
  labelPosition?: 'left' | 'top';
}

export default Vue.extend({
  name: 'SForm',
  props: {
    model: {
      type: Object,
      default: () => ({})
    },
    labelWidth: {
      type: [String, Number],
      default: '80px'
    },
    labelPosition: {
      type: String,
      default: 'left',
      validator: (val: string) => ['left', 'top'].includes(val)
    }
  },
  data() {
    return {
      // The model has to be resolved inside `data()`: Vue 2 evaluates
      // `provide()` before the `created` hook, so anything assigned later would
      // leave the injected model permanently empty.
      formData: (this.model || {}) as Record<string, any>
    };
  },
  watch: {
    model(val: Record<string, any>) {
      this.formData = val || {};
    }
  },
  provide(): object {
    // Vue 2 evaluates `provide()` exactly once, so the mutable parts are
    // exposed as getters.
    return {
      form: {
        model: () => this.formData,
        labelWidth: () => this.labelWidth,
        labelPosition: () => this.labelPosition
      }
    };
  },
  methods: {
    handleSubmit(evt: Event) {
      evt.preventDefault();
      this.$emit('submit', this.formData);
    },
    submit() {
      this.$emit('submit', this.formData);
    }
  }
});
</script>

<template>
  <form class="sw-form" :class="'sw-form--label-' + labelPosition" @submit="handleSubmit">
    <slot />
  </form>
</template>

<style lang="scss" scoped>
@import '../../../theme/form.scss';
</style>
