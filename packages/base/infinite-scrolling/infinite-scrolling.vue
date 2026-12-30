<script lang="ts">
import Vue from 'vue';

interface InfiniteScrollingProps {
  distance?: number;
}

export default Vue.extend({
  name: 'SInfiniteScrolling',
  props: {
    distance: {
      type: Number,
      default: 100
    }
  },
  mounted() {
    // The template ref is only available through `$refs`, a data property with
    // the same name would stay `null` forever.
    const container = this.$refs.containerRef as HTMLDivElement | undefined;
    if (container) {
      container.addEventListener('scroll', this.handleScroll);
    }
  },
  beforeDestroy() {
    const container = this.$refs.containerRef as HTMLDivElement | undefined;
    if (container) {
      container.removeEventListener('scroll', this.handleScroll);
    }
  },
  methods: {
    handleScroll() {
      const container = this.$refs.containerRef as HTMLDivElement | undefined;
      if (container) {
        const { scrollTop, scrollHeight, clientHeight } = container;
        if (scrollHeight - scrollTop - clientHeight < this.distance) {
          this.$emit('loadMore');
        }
      }
    }
  }
});
</script>

<template>
  <div ref="containerRef" class="sw-infinite-scrolling">
    <slot />
    <div v-if="$slots.loading" class="sw-infinite-scrolling__loading">
      <slot name="loading" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/infinite-scrolling.scss';
</style>