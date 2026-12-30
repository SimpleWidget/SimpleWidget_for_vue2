<script lang="ts">
import Vue, { PropType } from 'vue';
import SButton from '../button/button.vue';
import { moveToBody } from '../../utils/portal';

interface ConfirmBoxProps {
  show?: boolean;
  title?: string;
  content?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
  onClose?: () => void;
}

export default Vue.extend({
  name: 'SConfirmBox',
  components: { SButton },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    content: {
      type: String,
      default: ''
    },
    confirmText: {
      type: String,
      default: '确定'
    },
    cancelText: {
      type: String,
      default: '取消'
    },
    onConfirm: {
      type: Function as PropType<() => void | Promise<void>>,
      default: undefined
    },
    onCancel: {
      type: Function as PropType<() => void | Promise<void>>,
      default: undefined
    },
    onClose: {
      type: Function as PropType<() => void>,
      default: undefined
    }
  },
  data() {
    return {
      isLoading: false as boolean
    };
  },
  mounted() {
    // Vue 2 has no `<teleport>`; relocate the confirm box to `document.body`.
    moveToBody(this.$el as HTMLElement);
  },
  methods: {
    handleClose() {
      this.$emit('update:show', false);
      if (this.onClose) {
        this.onClose();
      }
    },
    async handleConfirm() {
      this.isLoading = true;
      try {
        if (this.onConfirm) {
          await this.onConfirm();
        }
        this.$emit('confirm');
      } finally {
        this.isLoading = false;
        this.handleClose();
      }
    },
    async handleCancel() {
      this.isLoading = true;
      try {
        if (this.onCancel) {
          await this.onCancel();
        }
        this.$emit('cancel');
      } finally {
        this.isLoading = false;
        this.handleClose();
      }
    }
  }
});
</script>

<template>
  <transition name="sw-confirm-box__trans" appear>
    <div v-show="show" class="sw-confirm-box">
      <div class="sw-confirm-box__mask" />
      <div class="sw-confirm-box__container">
        <div class="sw-confirm-box__header">
          <div class="sw-confirm-box__title">{{ title }}</div>
          <span
            class="sw-confirm-box__close"
            :style="{ opacity: isLoading ? 0.5 : 1 }"
            @click="handleClose"
          >✕</span>
        </div>
        <div class="sw-confirm-box__body">{{ content }}</div>
        <div class="sw-confirm-box__footer">
          <SButton :disabled="isLoading" @click="handleCancel">
            {{ cancelText }}
          </SButton>
          <SButton type="primary" :loading="isLoading" @click="handleConfirm">
            {{ confirmText }}
          </SButton>
        </div>
      </div>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
@import '../../../theme/confirm-box.scss';

.sw-confirm-box__close {
  cursor: pointer;
  opacity: 0.7;
  &:hover {
    opacity: 1;
  }
}
</style>
