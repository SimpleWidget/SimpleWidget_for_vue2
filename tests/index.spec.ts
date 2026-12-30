import { describe, expect, it } from 'vitest';
import * as library from '../packages/index';
import SimpleWidget from '../packages/index';

const COMPONENT_NAMES = [
  'SAlert',
  'SAvatar',
  'SBackTop',
  'SBadge',
  'SBox',
  'SBreadcrumb',
  'SBreadcrumbItem',
  'SButton',
  'SCalendar',
  'SCard',
  'SCheckbox',
  'SCheckboxGroup',
  'SConfirmBox',
  'SCountDown',
  'SDatePicker',
  'SDialog',
  'SDivider',
  'SDropdown',
  'SDropdownItem',
  'SEmpty',
  'SForm',
  'SFormItem',
  'SIcon',
  'SImage',
  'SImagePreview',
  'SInfiniteScrolling',
  'SInput',
  'SInputNumber',
  'SLayout',
  'SLink',
  'SLoading',
  'SMenu',
  'SMenuItem',
  'SMessage',
  'SNotification',
  'SOption',
  'SPagination',
  'SProgress',
  'SRadio',
  'SRadioGroup',
  'SRipple',
  'SSelect',
  'SSkeleton',
  'SSlider',
  'SSpace',
  'SSteps',
  'SStepsItem',
  'SSwitch',
  'STable',
  'STabs',
  'STabsItem',
  'STag',
  'STextarea',
  'STooltip',
  'STree',
  'STreeNode',
  'SUpload',
  'SWatermark'
];

describe('package entry point', () => {
  it('exports every component of the library', () => {
    expect(COMPONENT_NAMES).toHaveLength(58);

    COMPONENT_NAMES.forEach(name => {
      expect((library as any)[name], `${name} is not exported`).toBeTruthy();
      expect((library as any)[name].options.name, `${name} has no name`).toBe(name);
    });
  });

  it('exposes the list of components', () => {
    expect(library.components).toHaveLength(58);
    expect(library.components.map((c: any) => c.options.name)).toEqual(
      COMPONENT_NAMES
    );
  });

  it('registers every component when the plugin is installed', () => {
    const registered: string[] = [];
    const app = {
      component: (name: string) => {
        registered.push(name);
      }
    } as any;

    SimpleWidget.install(app);

    expect(registered).toHaveLength(58);
    expect(registered).toContain('SButton');
    expect(registered).toContain('SDropdown');
  });
});
