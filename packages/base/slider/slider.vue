<script lang="ts">
import Vue from 'vue';

interface SliderProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showInput?: boolean;
}

export default Vue.extend({
  name: 'SSlider',
  props: {
    modelValue: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    },
    step: {
      type: Number,
      default: 1
    },
    disabled: {
      type: Boolean,
      default: false
    },
    showInput: {
      type: Boolean,
      default: false
    }
  },
  model: {
    prop: 'modelValue',
    event: 'update:modelValue'
  },
  data() {
    return {
      dragging: false as boolean
    };
  },
  computed: {
    percentage(): number {
      if (this.max === this.min) return 0;
      return ((this.modelValue - this.min) / (this.max - this.min)) * 100;
    },
    classes(): object {
      return {
        'sw-slider--disabled': this.disabled,
        'sw-slider--dragging': this.dragging
      };
    }
  },
  mounted() {
    document.addEventListener('mousemove', this.handleDragMove);
    document.addEventListener('mouseup', this.handleDragEnd);
    document.addEventListener('touchmove', this.handleDragMove, { passive: false });
    document.addEventListener('touchend', this.handleDragEnd);
  },
  beforeDestroy() {
    document.removeEventListener('mousemove', this.handleDragMove);
    document.removeEventListener('mouseup', this.handleDragEnd);
    document.removeEventListener('touchmove', this.handleDragMove);
    document.removeEventListener('touchend', this.handleDragEnd);
  },
  methods: {
    /** Snap a raw value onto the `step` grid and clamp it into `[min, max]`. */
    normalize(value: number): number {
      const step = this.step > 0 ? this.step : 1;
      const stepped = Math.round((value - this.min) / step) * step + this.min;
      const decimals = (String(step).split('.')[1] || '').length;
      const snapped = Number(stepped.toFixed(decimals));
      return Math.min(Math.max(snapped, this.min), this.max);
    },
    setValue(value: number) {
      const normalized = this.normalize(value);
      if (normalized === this.modelValue) return;
      this.$emit('update:modelValue', normalized);
      this.$emit('change', normalized);
    },
    /** Move the thumb to the position of the pointer inside the track. */
    updateFromClientX(clientX: number) {
      const track = this.$refs.track as HTMLElement | undefined;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (!rect.width) return;
      let ratio = (clientX - rect.left) / rect.width;
      ratio = Math.min(Math.max(ratio, 0), 1);
      this.setValue(this.min + ratio * (this.max - this.min));
    },
    startDrag(e: MouseEvent | TouchEvent) {
      if (this.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      this.dragging = true;
      const clientX =
        'touches' in e && e.touches.length ? e.touches[0].clientX : (e as MouseEvent).clientX;
      this.updateFromClientX(clientX);
    },
    handleDragMove(e: MouseEvent | TouchEvent) {
      if (!this.dragging || this.disabled) return;
      if (e.cancelable) e.preventDefault();
      const clientX =
        'touches' in e && e.touches.length ? e.touches[0].clientX : (e as MouseEvent).clientX;
      this.updateFromClientX(clientX);
    },
    handleDragEnd() {
      this.dragging = false;
    },
    handleThumbMouseDown(e: MouseEvent) {
      this.startDrag(e);
    },
    handleThumbTouchStart(e: TouchEvent) {
      this.startDrag(e);
    },
    handleTrackMouseDown(e: MouseEvent) {
      this.startDrag(e);
    },
    handleTrackTouchStart(e: TouchEvent) {
      this.startDrag(e);
    },
    handleInput(e: Event) {
      const target = e.target as HTMLInputElement;
      const val = Number(target.value);
      if (Number.isNaN(val)) return;
      this.setValue(val);
    }
  }
});
</script>

<template>
  <div class="sw-slider" :class="classes">
    <div
      ref="track"
      class="sw-slider__track"
      @mousedown="handleTrackMouseDown"
      @touchstart="handleTrackTouchStart"
    >
      <div class="sw-slider__fill" :style="{ width: percentage + '%' }" />
      <div
        class="sw-slider__thumb"
        :style="{ left: percentage + '%' }"
        @mousedown="handleThumbMouseDown"
        @touchstart="handleThumbTouchStart"
      />
    </div>
    <input
      v-if="showInput"
      type="number"
      class="sw-slider__input"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      @input="handleInput"
    />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/slider.scss';
</style>
