<script lang="ts">
import Vue, { PropType } from 'vue';

interface PaginationProps {
  total: number;
  current?: number;
  pageSize?: number;
  pageSelect?: number[];
  showJumpSearch?: boolean;
}

export default Vue.extend({
  name: 'SPagination',
  // Vue 2 binds `v-model` to the `value` prop and the `input` event by
  // default. The components of this library use the API of Vue 3, so the
  // binding is declared explicitly here.
  model: {
    prop: 'current',
    event: 'update:current'
  },
  props: {
    total: {
      type: Number,
      required: true
    },
    current: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 10
    },
    pageSelect: {
      type: Array as PropType<number[]>,
      default: () => []
    },
    showJumpSearch: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      currentPage: this.current,
      currentPageSize: this.pageSize
    };
  },
  computed: {
    totalPages(): number {
      if (this.currentPageSize <= 0) return 0;
      return Math.ceil(this.total / this.currentPageSize);
    },
    pages(): number[] {
      const result: number[] = [];
      for (let i = 1; i <= this.totalPages; i++) {
        result.push(i);
      }
      return result;
    },
    showPageSelect(): boolean {
      return this.pageSelect.length > 0;
    }
  },
  watch: {
    current(val: number) {
      this.currentPage = val;
    },
    pageSize(val: number) {
      this.currentPageSize = val;
    }
  },
  methods: {
    handleClick(page: number) {
      if (Number.isNaN(page)) return;
      if (page < 1 || page > this.totalPages) return;
      this.currentPage = page;
      this.$emit('update:current', page);
      this.$emit('change', page);
    },
    handlePrev() {
      if (this.currentPage > 1) {
        this.handleClick(this.currentPage - 1);
      }
    },
    handleNext() {
      if (this.currentPage < this.totalPages) {
        this.handleClick(this.currentPage + 1);
      }
    },
    handleJumpEnter(e: KeyboardEvent) {
      const target = e.target as HTMLInputElement;
      const page = parseInt(target.value, 10);
      // `parseInt('')` is `NaN` and every comparison with `NaN` is `false`,
      // so the value has to be validated explicitly.
      if (Number.isNaN(page)) return;
      this.handleClick(page);
    },
    handlePageSizeChange(e: Event) {
      const target = e.target as HTMLSelectElement;
      const size = parseInt(target.value, 10);
      if (Number.isNaN(size) || size <= 0) return;
      this.currentPageSize = size;
      this.$emit('update:pageSize', size);
      this.$emit('pageSizeChange', size);
      if (this.currentPage > this.totalPages) {
        this.handleClick(this.totalPages);
      }
    }
  }
});
</script>

<template>
  <div class="sw-pagination">
    <select
      v-if="showPageSelect"
      class="sw-pagination__size"
      :value="currentPageSize"
      @change="handlePageSizeChange"
    >
      <option v-for="size in pageSelect" :key="size" :value="size">{{ size }} 条/页</option>
    </select>

    <button
      class="sw-pagination__button"
      :disabled="currentPage <= 1"
      @click="handlePrev"
    >
      ‹
    </button>

    <div class="sw-pagination__pages">
      <div
        v-for="page in pages"
        :key="page"
        :class="['sw-pagination__item', { 'sw-pagination__item--active': currentPage === page }]"
        @click="handleClick(page)"
      >
        {{ page }}
      </div>
    </div>

    <button
      class="sw-pagination__button"
      :disabled="currentPage >= totalPages"
      @click="handleNext"
    >
      ›
    </button>

    <input
      v-if="showJumpSearch"
      type="number"
      class="sw-pagination__jump"
      placeholder="跳转"
      @keyup.enter="handleJumpEnter"
    />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/pagination.scss';
</style>
