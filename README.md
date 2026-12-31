# SimpleWidget for Vue 2

A cross framework UI component library. This repository contains the Vue 2
implementation, the [Vue 3](https://github.com/SimpleWidget/SimpleWidget_for_vue3),
[React](https://github.com/SimpleWidget/SimpleWidget_for_React) and
[Flutter](https://github.com/SimpleWidget/SimpleWidget_for_Flutter) ports share
the same design tokens and the same component API.

- 58 components
- Design tokens that are shared with the other frameworks
- Written in TypeScript, type declarations are shipped with the package
- No runtime dependency besides Vue itself

## Installation

```bash
pnpm add simplewidget-for-vue2
# or
npm install simplewidget-for-vue2
```

Vue is a peer dependency, it is not bundled:

```json
{
  "peerDependencies": {
    "vue": "^2.6.14 || ^2.7.0"
  }
}
```

## Quick start

Register every component at once:

```ts
import Vue from 'vue';
import SimpleWidget from 'simplewidget-for-vue2';
import 'simplewidget-for-vue2/style.css';

Vue.use(SimpleWidget);

new Vue({
  render: h => h(App)
}).$mount('#app');
```

Or register the components one by one:

```ts
import { SButton, SInput } from 'simplewidget-for-vue2';

Vue.use(SButton);
Vue.use(SInput);
```

Every component can also be used locally:

```vue
<template>
  <SButton type="primary" @click="onClick">Click me</SButton>
</template>

<script>
import { SButton } from 'simplewidget-for-vue2';

export default {
  components: { SButton },
  methods: {
    onClick() {
      // ...
    }
  }
};
</script>
```

## Examples

### Button

```vue
<template>
  <SButton type="primary" :loading="loading" @click="submit">
    Submit
  </SButton>
</template>
```

| Prop         | Type                | Default   | Description                       |
| ------------ | ------------------- | --------- | --------------------------------- |
| `type`       | `string`            | `default` | `primary`, `success`, …           |
| `size`       | `string`            | `middle`  | `large`, `middle`, `small`, `mini`|
| `nativeType` | `string`            | `button`  | `button`, `submit`, `reset`       |
| `loading`    | `boolean`           | `false`   | shows a spinner, disables the button |
| `disabled`   | `boolean`           | `false`   | disables the button               |

### Input

```vue
<template>
  <SInput v-model="value" placeholder="Type here" clear show-password />
</template>
```

The component uses the API of Vue 3: the value is bound with `v-model`
(`modelValue` / `update:modelValue`) and the callbacks are passed as props
(`onInput`, `onChange`, `onFocus`, `onBlur`, `onEnter`, `onSearch`,
`onClear`).

### Select

```vue
<template>
  <SSelect v-model="value" filterable clearable placeholder="Please choose">
    <SOption value="1" label="First" />
    <SOption value="2" label="Second" />
  </SSelect>
</template>
```

With `filterable` the dropdown renders a filter input that narrows the options
down while typing.

### Tabs, Menu, Tree and Steps

```vue
<template>
  <STabs v-model="active">
    <div class="sw-tabs__navs">
      <STabsItem label="First" name="first" />
      <STabsItem label="Second" name="second" />
    </div>
  </STabs>
</template>
```

### Tree

```vue
<template>
  <STree
    :data="treeData"
    show-checkbox
    default-expand-all
    @select="onSelect"
    @check="onCheck"
    @toggle="onToggle"
  />
</template>
```

A node is identified by its `key` field, falling back to its `label` when
`key` is missing. Checking a node checks all of its descendants.

| Prop                 | Type       | Default | Description                          |
| -------------------- | ---------- | ------- | ------------------------------------ |
| `data`               | `TreeNodeData[]` | `[]` | the nodes that are rendered     |
| `showCheckbox`       | `boolean`  | `false` | renders a checkbox per node         |
| `defaultExpandAll`   | `boolean`  | `false` | expands every node on the first render |
| `checkedKeys`        | `string[]` | –       | the checked keys (controlled)        |
| `defaultCheckedKeys` | `string[]` | `[]`    | the initially checked keys           |
| `expandedKeys`       | `string[]` | –       | the expanded keys (controlled)       |
| `defaultExpandedKeys`| `string[]` | `[]`    | the initially expanded keys          |

| Event                  | Payload                            | Description                     |
| ---------------------- | ---------------------------------- | ------------------------------- |
| `select`               | `(node: TreeNodeData)`             | a node was clicked              |
| `check`                | `(node: TreeNodeData, checked)`    | a checkbox was toggled          |
| `toggle`               | `(key: string, expanded: boolean)` | a node was expanded or collapsed |
| `update:checkedKeys`   | `(keys: string[])`                 | the checked keys changed        |
| `update:expandedKeys`  | `(keys: string[])`                 | the expanded keys changed       |

### Upload

```vue
<template>
  <SUpload :limit="3" @change="onChange" @exceed="onExceed" @remove="onRemove" />
</template>
```

Files past the `limit` are rejected, an `exceed` event is emitted. The preview
object URLs are revoked when a file is removed and when the component is
destroyed.

| Event    | Payload                        | Description                     |
| -------- | ------------------------------ | ------------------------------- |
| `change` | `(files: File[])`              | the accepted files              |
| `exceed` | `(files: File[], limit: number)` | the rejected files and the limit |
| `remove` | `(url: string, index: number)` | a file was removed              |

### Pagination

```vue
<template>
  <SPagination
    :total="120"
    :page-size="10"
    :page-select="[10, 20, 50]"
    show-jump-search
    @change="onChange"
    @size-change="onSizeChange"
  />
</template>
```

| Event              | Payload         | Description             |
| ------------------ | --------------- | ----------------------- |
| `update:current`   | `(page: number)`| the current page changed |
| `update:pageSize`  | `(size: number)`| the page size changed    |
| `change`           | `(page: number)`| the current page changed |
| `sizeChange`       | `(size: number)`| the page size changed    |

### Dialog, Confirm box, Message and Notification

```ts
import { showMessage, showNotification } from 'simplewidget-for-vue2';

showMessage({ message: 'Saved', type: 'success' });
showNotification({ title: 'Title', message: 'Body', type: 'primary' });
```

The toasts are rendered with the components themselves, the content is never
interpreted as markup.

The confirm box receives its callbacks as props, it does not emit `confirm` or
`cancel`:

```vue
<template>
  <SConfirmBox
    :show.sync="visible"
    title="Are you sure?"
    content="This action cannot be undone."
    :on-confirm="onConfirm"
    :on-cancel="onCancel"
    :on-close="onClose"
  />
</template>
```

## Components

| Area        | Components                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Basic       | Button, Link, Icon, Image, Avatar, Badge, Tag, Progress, Empty, Divider, Skeleton, Loading, Ripple, Tooltip                                                          |
| Form        | Input, Textarea, InputNumber, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch, Select, Option, DatePicker, Form, FormItem, Upload, Slider                 |
| Data        | Table, Pagination, Tree, TreeNode, Calendar, CountDown, Steps, StepsItem, Tabs, TabsItem, Menu, MenuItem, Breadcrumb, BreadcrumbItem, Dropdown, DropdownItem, Space, Layout, Box |
| Feedback    | Alert, Dialog, ConfirmBox, Message, Notification, BackTop, Watermark, InfiniteScrolling, ImagePreview                                                                |

## Browser support

The library is built for the modern evergreen browsers: Chrome, Edge, Firefox
and Safari, in their current major version. The build targets `es2015`, a
polyfill is needed for Internet Explorer 11.

## Development

```bash
pnpm install       # install the dependencies
pnpm dev           # start the demo application in dev/
pnpm lint          # eslint
pnpm typecheck     # vue-tsc --noEmit
pnpm test          # vitest, watch mode
pnpm test:run      # vitest, single run
pnpm build         # build the demo application and the library
pnpm build:lib     # build the library only
```

The demo application in `dev/` registers the whole library and shows every
component, it is the smoke test of the package.

## Contributing

1. Fork the repository and create a branch for your change.
2. Install the dependencies with `pnpm install`.
3. Make sure `pnpm lint`, `pnpm typecheck`, `pnpm test:run` and `pnpm build`
   pass.
4. Add a test for every bug you fix and every feature you add.
5. Open a pull request.

The design tokens are shared between the frameworks, they live in
`design-tokens/tokens.json` and are validated with
`design-tokens/scripts/validate-tokens.mjs`. Never derive a colour from
another colour, always use the token value.

## License

[MIT](./LICENSE)
