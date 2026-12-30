<script lang="ts">
import Vue from 'vue';

interface TreeNodeProps {
  label: string;
  children?: any[];
  disabled?: boolean;
  nodeKey?: string | number;
}

export default Vue.extend({
  name: 'STreeNode',
  props: {
    label: {
      type: String,
      default: ''
    },
    children: {
      type: Array,
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: false
    },
    nodeKey: {
      type: [String, Number],
      default: undefined
    }
  },
  inject: {
    tree: {
      default: null
    }
  },
  computed: {
    /**
     * Same key rule as `STree`: an explicit `node-key` wins, otherwise the label
     * is used. Both components therefore share one expansion/checked key space.
     */
    nodeIdentifier(): string {
      return this.nodeKey !== undefined && this.nodeKey !== null
        ? String(this.nodeKey)
        : String(this.label);
    },
    isExpanded(): boolean {
      const tree = (this as any).tree;
      return typeof tree?.isExpanded === 'function'
        ? tree.isExpanded(this.nodeIdentifier)
        : false;
    },
    isChecked(): boolean {
      const tree = (this as any).tree;
      return typeof tree?.isChecked === 'function'
        ? tree.isChecked(this.nodeIdentifier)
        : false;
    },
    showCheckbox(): boolean {
      const tree = (this as any).tree;
      return typeof tree?.showCheckbox === 'function' ? tree.showCheckbox() : false;
    },
    hasChildren(): boolean {
      return !!(this.children && this.children.length) || !!this.$slots.default;
    }
  },
  created() {
    const tree = (this as any).tree;
    if (typeof tree?.registerNode === 'function') {
      tree.registerNode({
        key: this.nodeIdentifier,
        hasChildren: () => this.hasChildren,
        expand: () => {
          if (typeof tree?.expandKey === 'function') {
            tree.expandKey(this.nodeIdentifier);
          }
        }
      });
    }
  },
  beforeDestroy() {
    const tree = (this as any).tree;
    if (typeof tree?.unregisterNode === 'function') {
      tree.unregisterNode(this.nodeIdentifier);
    }
  },
  methods: {
    handleClick() {
      if (this.disabled) return;
      const tree = (this as any).tree;
      if (typeof tree?.handleSelect === 'function') {
        tree.handleSelect({
          label: this.label,
          key: this.nodeIdentifier,
          children: this.children
        });
      }
    },
    handleToggle(e: MouseEvent) {
      e.stopPropagation();
      const tree = (this as any).tree;
      if (typeof tree?.toggleExpand === 'function') {
        tree.toggleExpand(this.nodeIdentifier);
      }
    },
    handleCheck(e: Event) {
      const tree = (this as any).tree;
      if (typeof tree?.handleCheck === 'function') {
        tree.handleCheck(this.nodeIdentifier, e);
      }
    }
  }
});
</script>

<template>
  <div class="sw-tree__node">
    <div class="sw-tree__node-content" @click="handleClick">
      <span
        v-if="hasChildren"
        class="sw-tree__arrow"
        :class="{ 'sw-tree__arrow--expanded': isExpanded }"
        @click="handleToggle"
      >▶</span>
      <label v-if="showCheckbox" class="sw-tree__checkbox" @click.stop>
        <input
          type="checkbox"
          class="sw-tree__checkbox-input"
          :checked="isChecked"
          :disabled="disabled"
          @change="handleCheck"
        />
      </label>
      <span class="sw-tree__label">{{ label }}</span>
    </div>
    <div v-if="hasChildren && isExpanded" class="sw-tree__children">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/tree.scss';
</style>
