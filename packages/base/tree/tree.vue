<script lang="ts">
import Vue, { PropType } from 'vue';

export interface TreeNodeData {
  label?: string;
  key?: string | number;
  children?: TreeNodeData[];
  disabled?: boolean;
}

export interface RegisteredNode {
  key: string;
  hasChildren: () => boolean;
  expand: () => void;
}

interface TreeProps {
  data?: TreeNodeData[];
  showCheckbox?: boolean;
  defaultExpandAll?: boolean;
  checkedKeys?: string[];
  onCheck?: (keys: string[]) => void;
}

export default Vue.extend({
  name: 'STree',
  props: {
    data: {
      type: Array as PropType<TreeNodeData[]>,
      default: () => []
    },
    showCheckbox: {
      type: Boolean,
      default: false
    },
    defaultExpandAll: {
      type: Boolean,
      default: false
    },
    checkedKeys: {
      type: Array as PropType<string[]>,
      default: () => []
    },
    onCheck: {
      type: Function as PropType<(keys: string[]) => void>,
      default: undefined
    }
  },
  data() {
    return {
      expandedKeys: [] as string[],
      checkedKeyList: [...(this.checkedKeys || [])] as string[],
      registeredNodes: [] as RegisteredNode[]
    };
  },
  watch: {
    checkedKeys(val: string[]) {
      this.checkedKeyList = [...(val || [])];
    }
  },
  mounted() {
    if (this.defaultExpandAll) {
      this.expandAll();
    }
  },
  methods: {
    /**
     * The key of a node. `key` wins, then the label, then the position in the
     * list. `tree-node` uses exactly the same rule, so both flavours of tree
     * share one expansion/checked key space.
     */
    getNodeKey(node: TreeNodeData, index: number, parentKey?: string): string {
      if (node && node.key !== undefined && node.key !== null) {
        return String(node.key);
      }
      if (node && node.label !== undefined && node.label !== null) {
        return String(node.label);
      }
      return parentKey ? `${parentKey}-${index}` : String(index);
    },
    isExpanded(key: string): boolean {
      return this.expandedKeys.indexOf(key) > -1;
    },
    isChecked(key: string): boolean {
      return this.checkedKeyList.indexOf(key) > -1;
    },
    expandKey(key: string) {
      if (this.expandedKeys.indexOf(key) === -1) {
        this.expandedKeys.push(key);
      }
    },
    toggleExpand(key: string) {
      const index = this.expandedKeys.indexOf(key);
      if (index > -1) {
        this.expandedKeys.splice(index, 1);
      } else {
        this.expandedKeys.push(key);
      }
    },
    expandAll() {
      this.data.forEach((node, index) => {
        if (node.children && node.children.length) {
          this.expandKey(this.getNodeKey(node, index));
        }
      });
      this.registeredNodes.forEach(node => {
        if (node.hasChildren()) {
          node.expand();
        }
      });
    },
    handleCheck(key: string, e: Event) {
      const target = e.target as HTMLInputElement;
      const index = this.checkedKeyList.indexOf(key);
      if (target.checked) {
        if (index === -1) {
          this.checkedKeyList.push(key);
        }
      } else if (index > -1) {
        this.checkedKeyList.splice(index, 1);
      }
      const keys = [...this.checkedKeyList];
      this.$emit('check', keys);
      if (this.onCheck) {
        this.onCheck(keys);
      }
    },
    handleSelect(node: TreeNodeData) {
      this.$emit('select', node);
    },
    registerNode(node: RegisteredNode) {
      this.registeredNodes.push(node);
    },
    unregisterNode(key: string) {
      const index = this.registeredNodes.findIndex(item => item.key === key);
      if (index > -1) {
        this.registeredNodes.splice(index, 1);
      }
    }
  },
  provide(): object {
    // Vue 2 evaluates `provide()` exactly once, so every piece of state that
    // can change at runtime is exposed as a getter / function.
    return {
      tree: {
        showCheckbox: () => this.showCheckbox,
        expandedKeys: () => this.expandedKeys,
        checkedKeys: () => this.checkedKeyList,
        isExpanded: (key: string) => this.isExpanded(key),
        isChecked: (key: string) => this.isChecked(key),
        expandKey: (key: string) => this.expandKey(key),
        toggleExpand: (key: string) => this.toggleExpand(key),
        handleCheck: (key: string, e: Event) => this.handleCheck(key, e),
        handleSelect: (node: TreeNodeData) => this.handleSelect(node),
        registerNode: (node: RegisteredNode) => this.registerNode(node),
        unregisterNode: (key: string) => this.unregisterNode(key)
      }
    };
  }
});
</script>

<template>
  <div class="sw-tree">
    <!-- The nodes of the `data` prop ... -->
    <div v-for="(node, index) in data" :key="index" class="sw-tree__node">
      <div class="sw-tree__node-content" @click="handleSelect(node)">
        <span
          v-if="node.children && node.children.length"
          class="sw-tree__arrow"
          :class="{ 'sw-tree__arrow--expanded': isExpanded(getNodeKey(node, index)) }"
          @click.stop="toggleExpand(getNodeKey(node, index))"
        >▶</span>
        <label v-if="showCheckbox" class="sw-tree__checkbox" @click.stop>
          <input
            type="checkbox"
            class="sw-tree__checkbox-input"
            :checked="isChecked(getNodeKey(node, index))"
            :disabled="!!node.disabled"
            @change="handleCheck(getNodeKey(node, index), $event)"
          />
        </label>
        <span class="sw-tree__label">{{ node.label }}</span>
      </div>
      <div
        v-if="node.children && node.children.length && isExpanded(getNodeKey(node, index))"
        class="sw-tree__children"
      >
        <div v-for="(child, childIndex) in node.children" :key="childIndex" class="sw-tree__node">
          <div class="sw-tree__node-content" @click="handleSelect(child)">
            <label v-if="showCheckbox" class="sw-tree__checkbox" @click.stop>
              <input
                type="checkbox"
                class="sw-tree__checkbox-input"
                :checked="isChecked(getNodeKey(child, childIndex, getNodeKey(node, index)))"
                :disabled="!!child.disabled"
                @change="handleCheck(getNodeKey(child, childIndex, getNodeKey(node, index)), $event)"
              />
            </label>
            <span class="sw-tree__label">{{ child.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ... and the nodes that are passed as the default slot. -->
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/tree.scss';
</style>
