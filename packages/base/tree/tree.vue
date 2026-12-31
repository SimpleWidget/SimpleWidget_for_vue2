<script lang="ts">
import Vue, { PropType } from 'vue';
import { getNodeKey, collectNodeKeys, collectExpandableKeys } from './types';
import type { TreeNodeData } from './types';

export interface RegisteredNode {
  key: string;
  hasChildren: () => boolean;
  expand: () => void;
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
    /** 勾选的节点标识(受控) */
    checkedKeys: {
      type: Array as PropType<string[]>,
      default: undefined
    },
    /** 默认勾选的节点标识(非受控) */
    defaultCheckedKeys: {
      type: Array as PropType<string[]>,
      default: () => []
    },
    /** 展开的节点标识(受控) */
    expandedKeys: {
      type: Array as PropType<string[]>,
      default: undefined
    },
    /** 默认展开的节点标识(非受控) */
    defaultExpandedKeys: {
      type: Array as PropType<string[]>,
      default: () => []
    }
  },
  data() {
    // Vue 2 的 `computed` 在 `data()` 之后才计算, 初始值只能在这里推导。
    return {
      expandedKeyList: [
        ...(this.defaultExpandAll
          ? collectExpandableKeys(this.data)
          : this.expandedKeys ?? this.defaultExpandedKeys ?? [])
      ] as string[],
      checkedKeyList: [...(this.checkedKeys ?? this.defaultCheckedKeys ?? [])] as string[],
      registeredNodes: [] as RegisteredNode[]
    };
  },
  watch: {
    checkedKeys(val: string[] | undefined) {
      if (val) {
        this.checkedKeyList = [...val];
      }
    },
    expandedKeys(val: string[] | undefined) {
      if (val) {
        this.expandedKeyList = [...val];
      }
    },
    defaultExpandAll(val: boolean) {
      if (val) {
        this.expandedKeyList = collectExpandableKeys(this.data);
      }
    }
  },
  mounted() {
    // 插槽里的节点没有 `data`, `defaultExpandAll` 需要额外的展开动作。
    if (this.defaultExpandAll) {
      this.expandAll();
    }
  },
  methods: {
    /**
     * 节点的唯一标识。`key` 优先, 其次 `nodeKey`, 最后回退到 `label`。
     * `tree-node` 使用完全相同的规则, 因此两种写法共享同一套展开/勾选状态。
     */
    getNodeKey(node: TreeNodeData): string {
      return getNodeKey(node);
    },
    isExpanded(key: string): boolean {
      return this.expandedKeyList.indexOf(key) > -1;
    },
    /**
     * 叶子节点看自身, 有子节点的节点看所有后代是否都被勾选。
     */
    isChecked(node: TreeNodeData): boolean {
      const keys = collectNodeKeys(node);
      if (keys.length <= 1) {
        return this.checkedKeyList.indexOf(keys[0]) > -1;
      }
      return keys.slice(1).every(key => this.checkedKeyList.indexOf(key) > -1);
    },
    expandKey(key: string) {
      if (this.expandedKeyList.indexOf(key) === -1) {
        this.expandedKeyList = [...this.expandedKeyList, key];
      }
    },
    /**
     * 展开 / 收起一个节点, 并报告新的状态。
     */
    toggleExpand(key: string): boolean {
      const wasExpanded = this.isExpanded(key);
      this.expandedKeyList = wasExpanded
        ? this.expandedKeyList.filter(item => item !== key)
        : [...this.expandedKeyList, key];
      this.$emit('update:expandedKeys', [...this.expandedKeyList]);
      this.$emit('toggle', key, !wasExpanded);
      return !wasExpanded;
    },
    expandAll() {
      collectExpandableKeys(this.data).forEach(key => this.expandKey(key));
      this.registeredNodes.forEach(node => {
        if (node.hasChildren()) {
          node.expand();
        }
      });
    },
    /**
     * 勾选 / 取消勾选, 子节点跟随父节点。
     */
    handleCheck(node: TreeNodeData, checked: boolean) {
      if (node.disabled) return;
      const next = new Set(this.checkedKeyList);
      collectNodeKeys(node).forEach(key => {
        if (checked) {
          next.add(key);
        } else {
          next.delete(key);
        }
      });
      this.checkedKeyList = Array.from(next);
      this.$emit('update:checkedKeys', [...this.checkedKeyList]);
      this.$emit('check', node, checked);
    },
    /**
     * 模板里的 change 事件 -> (node, checked)。
     */
    handleCheckEvent(node: TreeNodeData, e: Event) {
      const target = e.target as HTMLInputElement;
      this.handleCheck(node, !!target.checked);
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
    // Vue 2 的 `provide()` 只求值一次, 因此所有运行时可能变化的状态都必须
    // 通过 getter / 函数暴露, 否则子节点拿到的永远是初始值。
    return {
      tree: {
        showCheckbox: () => this.showCheckbox,
        expandedKeys: () => this.expandedKeyList,
        checkedKeys: () => this.checkedKeyList,
        isExpanded: (key: string) => this.isExpanded(key),
        isChecked: (node: TreeNodeData) => this.isChecked(node),
        expandKey: (key: string) => this.expandKey(key),
        toggleExpand: (key: string) => this.toggleExpand(key),
        handleCheck: (node: TreeNodeData, checked: boolean) => this.handleCheck(node, checked),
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
    <!-- `data` 里的节点 ... -->
    <div v-for="(node, index) in data" :key="index" class="sw-tree__node">
      <div class="sw-tree__node-content" @click="handleSelect(node)">
        <span
          v-if="node.children && node.children.length"
          class="sw-tree__arrow"
          :class="{ 'sw-tree__arrow--expanded': isExpanded(getNodeKey(node)) }"
          @click.stop="toggleExpand(getNodeKey(node))"
        >▶</span>
        <label v-if="showCheckbox" class="sw-tree__checkbox" @click.stop>
          <input
            type="checkbox"
            class="sw-tree__checkbox-input"
            :checked="isChecked(node)"
            :disabled="!!node.disabled"
            @change="handleCheckEvent(node, $event)"
          />
        </label>
        <span class="sw-tree__label">{{ node.label }}</span>
      </div>
      <div
        v-if="node.children && node.children.length && isExpanded(getNodeKey(node))"
        class="sw-tree__children"
      >
        <div v-for="(child, childIndex) in node.children" :key="childIndex" class="sw-tree__node">
          <div class="sw-tree__node-content" @click="handleSelect(child)">
            <label v-if="showCheckbox" class="sw-tree__checkbox" @click.stop>
              <input
                type="checkbox"
                class="sw-tree__checkbox-input"
                :checked="isChecked(child)"
                :disabled="!!child.disabled"
                @change="handleCheckEvent(child, $event)"
              />
            </label>
            <span class="sw-tree__label">{{ child.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ... 以及通过默认插槽传入的节点。 -->
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../../theme/tree.scss';
</style>
