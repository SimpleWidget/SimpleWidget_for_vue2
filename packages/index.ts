/**
 * SimpleWidget for Vue 2
 *
 * The public entry point of the library. It re-exports every component and
 * provides a Vue plugin that registers all of them at once.
 */
import Vue from 'vue';

import { SAlert } from './base/alert/index';
import { SAvatar } from './base/avatar/index';
import { SBackTop } from './base/back-top/index';
import { SBadge } from './base/badge/index';
import { SBox } from './base/box/index';
import { SBreadcrumb } from './base/breadcrumb/index';
import { SBreadcrumbItem } from './base/breadcrumb-item/index';
import { SButton } from './base/button/index';
import { SCalendar } from './base/calendar/index';
import { SCard } from './base/card/index';
import { SCheckbox } from './base/checkbox/index';
import { SCheckboxGroup } from './base/checkbox-group/index';
import { SConfirmBox } from './base/confirm-box/index';
import { SCountDown } from './base/count-down/index';
import { SDatePicker } from './base/date-picker/index';
import { SDialog } from './base/dialog/index';
import { SDivider } from './base/divider/index';
import { SDropdown } from './base/dropdown/index';
import { SDropdownItem } from './base/dropdown-item/index';
import { SEmpty } from './base/empty/index';
import { SForm } from './base/form/index';
import { SFormItem } from './base/form-item/index';
import { SIcon } from './base/icon/index';
import { SImage } from './base/image/index';
import { SImagePreview } from './base/image-preview/index';
import { SInfiniteScrolling } from './base/infinite-scrolling/index';
import { SInput } from './base/input/index';
import { SInputNumber } from './base/input-number/index';
import { SLayout } from './base/layout/index';
import { SLink } from './base/link/index';
import { SLoading } from './base/loading/index';
import { SMenu } from './base/menu/index';
import { SMenuItem } from './base/menu-item/index';
import { SMessage } from './base/message/index';
import { SNotification } from './base/notification/index';
import { SOption } from './base/option/index';
import { SPagination } from './base/pagination/index';
import { SProgress } from './base/progress/index';
import { SRadio } from './base/radio/index';
import { SRadioGroup } from './base/radio-group/index';
import { SRipple } from './base/ripple/index';
import { SSelect } from './base/select/index';
import { SSkeleton } from './base/skeleton/index';
import { SSlider } from './base/slider/index';
import { SSpace } from './base/space/index';
import { SSteps } from './base/steps/index';
import { SStepsItem } from './base/steps-item/index';
import { SSwitch } from './base/switch/index';
import { STable } from './base/table/index';
import { STabs } from './base/tabs/index';
import { STabsItem } from './base/tabs-item/index';
import { STag } from './base/tag/index';
import { STextarea } from './base/textarea/index';
import { STooltip } from './base/tooltip/index';
import { STree } from './base/tree/index';
import { STreeNode } from './base/tree-node/index';
import { SUpload } from './base/upload/index';
import { SWatermark } from './base/watermark/index';

// The icon font and the icon classes are global stylesheets, they are
// imported once for the whole library.
import '../theme/font/sw-icons.css';
import '../theme/icon.css';

export { showMessage } from './base/message/index';
export { showNotification } from './base/notification/index';

export type { TreeNodeData } from './base/tree/types';

export {
  SAlert,
  SAvatar,
  SBackTop,
  SBadge,
  SBox,
  SBreadcrumb,
  SBreadcrumbItem,
  SButton,
  SCalendar,
  SCard,
  SCheckbox,
  SCheckboxGroup,
  SConfirmBox,
  SCountDown,
  SDatePicker,
  SDialog,
  SDivider,
  SDropdown,
  SDropdownItem,
  SEmpty,
  SForm,
  SFormItem,
  SIcon,
  SImage,
  SImagePreview,
  SInfiniteScrolling,
  SInput,
  SInputNumber,
  SLayout,
  SLink,
  SLoading,
  SMenu,
  SMenuItem,
  SMessage,
  SNotification,
  SOption,
  SPagination,
  SProgress,
  SRadio,
  SRadioGroup,
  SRipple,
  SSelect,
  SSkeleton,
  SSlider,
  SSpace,
  SSteps,
  SStepsItem,
  SSwitch,
  STable,
  STabs,
  STabsItem,
  STag,
  STextarea,
  STooltip,
  STree,
  STreeNode,
  SUpload,
  SWatermark
};

export const components = [
  SAlert,
  SAvatar,
  SBackTop,
  SBadge,
  SBox,
  SBreadcrumb,
  SBreadcrumbItem,
  SButton,
  SCalendar,
  SCard,
  SCheckbox,
  SCheckboxGroup,
  SConfirmBox,
  SCountDown,
  SDatePicker,
  SDialog,
  SDivider,
  SDropdown,
  SDropdownItem,
  SEmpty,
  SForm,
  SFormItem,
  SIcon,
  SImage,
  SImagePreview,
  SInfiniteScrolling,
  SInput,
  SInputNumber,
  SLayout,
  SLink,
  SLoading,
  SMenu,
  SMenuItem,
  SMessage,
  SNotification,
  SOption,
  SPagination,
  SProgress,
  SRadio,
  SRadioGroup,
  SRipple,
  SSelect,
  SSkeleton,
  SSlider,
  SSpace,
  SSteps,
  SStepsItem,
  SSwitch,
  STable,
  STabs,
  STabsItem,
  STag,
  STextarea,
  STooltip,
  STree,
  STreeNode,
  SUpload,
  SWatermark
];

/**
 * Registers every component of the library on the given Vue instance.
 *
 * ```ts
 * import Vue from 'vue';
 * import SimpleWidget from 'simplewidget-for-vue2';
 *
 * Vue.use(SimpleWidget);
 * ```
 */
export function install(app: typeof Vue): void {
  components.forEach(component => {
    const anyComponent = component as any;
    if (typeof anyComponent.install === 'function') {
      anyComponent.install(app);
    } else if (anyComponent.options && anyComponent.options.name) {
      app.component(anyComponent.options.name, anyComponent);
    }
  });
}

export default {
  install,
  components
};
