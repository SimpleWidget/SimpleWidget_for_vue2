<script lang="ts">
import Vue from 'vue';

function revoke(url: string) {
  if (url && url.indexOf('blob:') === 0 && typeof URL.revokeObjectURL === 'function') {
    URL.revokeObjectURL(url);
  }
}

export default Vue.extend({
  name: 'SUpload',
  props: {
    accept: {
      type: String,
      default: '*'
    },
    multiple: {
      type: Boolean,
      default: false
    },
    limit: {
      type: Number,
      default: 3
    }
  },
  data() {
    return {
      fileList: [] as string[]
    };
  },
  computed: {
    isLimitReached(): boolean {
      return this.limit > 0 && this.fileList.length >= this.limit;
    },
    classList(): Record<string, boolean> {
      return {
        'sw-upload--limit': this.isLimitReached
      };
    }
  },
  methods: {
    handleClick() {
      if (this.isLimitReached) return;
      (this.$refs.inputRef as HTMLInputElement)?.click();
    },
    handleChange(evt: Event) {
      const target = evt.target as HTMLInputElement;
      const files = target.files;
      if (!files || !files.length) return;

      const all = Array.from(files);
      // `limit` 为 0 表示不限制
      const remain = this.limit > 0 ? Math.max(this.limit - this.fileList.length, 0) : all.length;
      const accepted = all.slice(0, remain);

      if (accepted.length < all.length) {
        // 被拒绝的文件 + 上限值
        this.$emit('exceed', all.slice(accepted.length), this.limit);
      }

      if (accepted.length) {
        this.$emit('change', accepted);
      }

      accepted.forEach(file => {
        const url = URL.createObjectURL(file);
        this.fileList.push(url);
      });

      // Reset the input so that the very same file can be picked again.
      target.value = '';
    },
    handleRemove(index: number) {
      const url = this.fileList[index];
      this.fileList.splice(index, 1);
      revoke(url);
      // 被移除项的 url + 索引
      this.$emit('remove', url, index);
    }
  },
  beforeDestroy() {
    // Object URLs are not garbage collected, they have to be released manually.
    this.fileList.forEach(revoke);
  }
});
</script>

<template>
  <div class="sw-upload" :class="classList">
    <input
      ref="inputRef"
      type="file"
      class="sw-upload__input"
      :accept="accept"
      :multiple="multiple"
      :disabled="isLimitReached"
      @change="handleChange"
    />
    <div class="sw-upload__trigger" @click="handleClick">
      <span class="sw-upload__icon">+</span>
    </div>
    <span class="sw-upload__tip">点击上传</span>
    <div v-if="fileList.length" class="sw-upload__list">
      <div v-for="(url, index) in fileList" :key="index" class="sw-upload__item">
        <img :src="url" alt="" />
        <span class="sw-upload__remove" @click="handleRemove(index)">✕</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/upload.scss';
</style>
