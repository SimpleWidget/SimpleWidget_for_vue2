<script lang="ts">
import Vue, { PropType } from 'vue';
import type { TreeNodeData } from '../tree/types';

export default Vue.extend({
  name: 'STreeNode',
  props: {
    label: {
      type: String,
      default: ''
    },
    children: {
      type: Array as PropType<TreeNodeData[]>,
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
     * Same key rule as `STree`: an explicit `node-key` wins, otherwise the
     * label is used. Both components therefore share one expansion/checked
     * key space.
     */
    nodeIdentifier(): string {
      return this.nodeKey !== undefined && this.nodeKey !== null
        ? String(this.nodeKey)
        : String(this.label ?? '');
    },
    /**
     * The data of the node. It is the payload of the `select` and `check`
     * events of the tree. `key` and `nodeKey` carry the same identifier so
     * that both naming conventions can be used.
     */
    node(): TreeNodeData {
      return {
        label: this.label,
        key: this.nodeIdentifier,
        nodeKey: this.nodeIdentifier,
        children: this.children,
        disabled: this.disabled
      };
    },
    isExpanded(): boolean {
      const tree = (this as any).tree;
      return typeof tree?.isExpanded === 'function'
        ? tree.isExpanded(this.nodeIdentifier)
        : false;
    },
    isChecked(): boolean {
      const tree = (this as any).tree;
      return typeof tree?.isChecked === 'function' ? tree.isChecked(this.node) : false;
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
        tree.handleSelect(this.node);
      }
    },
    handleToggle(e: MouseEvent) {
      e.stopPropagation();
      const tree = (this as any).tree;
      if (typeof tree?.toggleExpand === 'function') {
        // The tree reports the change to its own consumer, the node reports
        // it to whoever listens on the node directly.
        const expanded = tree.toggleExpand(this.nodeIdentifier);
        this.$emit('toggle', this.nodeIdentifier, expanded);
      }
    },
    handleCheck(e: Event) {
      e.stopPropagation();
      const target = e.target as HTMLInputElement;
      const tree = (this as any).tree;
      if (typeof tree?.handleCheck === 'function') {
        tree.handleCheck(this.node, !!target.checked);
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
