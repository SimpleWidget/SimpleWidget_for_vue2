# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

The API of the package is aligned with the cross framework specification
(`docs/guide/api-consistency.md`), the Vue 3 implementation is the reference.

### Added

- `Tree` emits `toggle` with `(key, expanded)`, `update:checkedKeys` and
  `update:expandedKeys`.
- `Tree` accepts the `expandedKeys` and `defaultExpandedKeys` props, the
  expansion state can be controlled from the outside.
- `Tree` shares the node key rules and the expansion state between the data
  driven nodes and the `STreeNode` children, the state is provided as getters
  because Vue 2 evaluates `provide()` only once.

### Changed

- **Breaking:** `Upload` renamed its `limit` event to `exceed`. The payload is
  now `(files: File[], limit: number)` — the rejected files and the limit —
  instead of the number of already selected files.
- **Breaking:** `Upload` emits `change` with the accepted files as a `File[]`
  instead of the raw `FileList`.
- **Breaking:** `Upload` emits `remove` with `(url: string, index: number)`.
- **Breaking:** `Pagination` renamed its `pageSizeChange` event to
  `sizeChange`, the name has to match on every platform.
- **Breaking:** `Tree` emits `check` with `(node, checked)` instead of the
  array of the checked keys. The keys are reported by `update:checkedKeys`.
- **Breaking:** `Tree` removed the `onCheck` prop, it duplicated the `check`
  event.
- **Breaking:** `ConfirmBox` no longer emits `confirm` and `cancel`, the
  callbacks are passed as the `onConfirm` / `onCancel` / `onClose` props.
- `Tree` checks all the descendants of a node, like the Vue 3 implementation.

## [0.1.0]

### Added

- 58 components, ported from the Vue 3 implementation of the library.
- The package entry point `packages/index.ts` exports every component and
  provides a Vue plugin that registers all of them at once.
- A library build that emits an ES, an UMD and a CommonJS bundle, the
  stylesheet and the icon font.
- Type declarations, they are emitted into `dist/types`.
- A test suite with Vitest, `@vue/test-utils` v1 and jsdom.
- A continuous integration workflow and a publish workflow.

### Fixed

- The components that used `<teleport>` (dialog, confirm box, image preview)
  are moved to `document.body` instead, Vue 2 has no `<teleport>`.
- The values that are shared with a child component are provided as getters
  again, `provide()` is evaluated only once in Vue 2. This revives the tab
  highlight, the menu highlight, the filterable select, the tree expansion and
  the form model.
- The tree provides its state, the tree node was inert without it.
- The calendar honours its `value` prop.
- The steps are numbered with the `registerItem` / `getItemIndex` mechanism of
  Vue 3.
- The checkbox group and the radio group share their live state with their
  children.
- The dropdown has an `index.ts` and can be installed.
- The button has a `loading` prop, the tag, the confirm box and the input
  support the callback props of Vue 3.
- The slider can be dragged with the mouse or a finger.
- The pagination validates the page number of the jump input and offers a page
  size selector.
- The upload enforces its limit and releases the object URLs of the previews.
- The tree renders a real checkbox and supports `defaultExpandAll`.
- The message and the notification service render the content with the
  components instead of an `innerHTML` string, this removes an XSS vector.
- The theme consumes the design tokens directly instead of deriving the
  colours, and the icon font is emitted with the build again.
