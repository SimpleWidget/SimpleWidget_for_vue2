<template>
  <div id="dev">
    <h2>SimpleWidget_for_vue2 — demo</h2>
    <p class="intro">
      The demo registers the whole library through the public entry point of
      the package, every component below is the real component.
    </p>

    <h3>Button</h3>
    <div class="row">
      <SButton type="primary">Primary</SButton>
      <SButton type="success">Success</SButton>
      <SButton type="warning">Warning</SButton>
      <SButton type="danger">Danger</SButton>
      <SButton type="info">Info</SButton>
      <SButton type="text">Text</SButton>
      <SButton disabled>Disabled</SButton>
      <SButton type="primary" loading>Loading</SButton>
    </div>

    <h3>Link · Icon · Badge · Tag</h3>
    <div class="row">
      <SLink type="primary" href="#">Primary link</SLink>
      <SLink type="success" href="#">Success link</SLink>
      <SLink type="danger" disabled>Disabled link</SLink>
      <SIcon name="close" />
      <SBadge :value="5" />
      <SBadge :value="100" :max="99" />
      <SBadge dot />
      <STag>Tag</STag>
      <STag type="success">Success</STag>
      <STag type="danger" :close="true" @close="onTagClose">Closable</STag>
    </div>

    <h3>Avatar · Card · Progress · Empty</h3>
    <div class="row">
      <SAvatar src="https://avatars.githubusercontent.com/u/1?v=4" />
      <SAvatar text="SW" />
      <SProgress :percentage="60" />
      <SEmpty content="Nothing here" />
    </div>

    <h3>Input · Textarea · InputNumber</h3>
    <div class="row column">
      <SInput v-model="inputValue" placeholder="Please type" clear />
      <SInput
        v-model="passwordValue"
        type="password"
        placeholder="Password"
        show-password
        style="width: 220px"
      />
      <SInput v-model="searchValue" search placeholder="Search" style="width: 260px" />
      <STextarea v-model="textareaValue" placeholder="Please type" :rows="3" />
      <SInputNumber v-model="numberValue" :min="0" :max="10" />
    </div>

    <h3>Select (filterable) · Option</h3>
    <div class="row">
      <SSelect v-model="selectValue" placeholder="Please choose" filterable clearable style="width: 220px">
        <SOption value="1" label="Option one" />
        <SOption value="2" label="Option two" />
        <SOption value="3" label="Option three" />
      </SSelect>
    </div>

    <h3>Checkbox · CheckboxGroup · Radio · RadioGroup · Switch</h3>
    <div class="row column">
      <div class="row">
        <SCheckbox v-model="checked">I agree</SCheckbox>
        <SCheckbox v-model="checked" disabled>Disabled</SCheckbox>
      </div>
      <SCheckboxGroup v-model="checkedGroup">
        <SCheckbox label="Apple" />
        <SCheckbox label="Banana" />
        <SCheckbox label="Cherry" />
      </SCheckboxGroup>
      <SRadioGroup v-model="radioValue">
        <SRadio label="1">Option one</SRadio>
        <SRadio label="2">Option two</SRadio>
      </SRadioGroup>
      <SSwitch v-model="switchValue" />
    </div>

    <h3>Slider · DatePicker · Calendar · CountDown</h3>
    <div class="row column">
      <SSlider v-model="sliderValue" show-input style="width: 320px" />
      <SDatePicker v-model="dateValue" style="width: 220px" />
      <SCalendar :value="calendarValue" style="width: 320px" />
      <SCountDown :time="60000" style="margin-top: 12px" />
    </div>

    <h3>Form · FormItem · Upload</h3>
    <div class="row column">
      <SForm :model="formModel" label-width="90px" @submit="onSubmit">
        <SFormItem label="Name">
          <SInput v-model="formModel.name" />
        </SFormItem>
        <SFormItem label="Fruit">
          <SSelect v-model="formModel.fruit">
            <SOption value="apple" label="Apple" />
            <SOption value="banana" label="Banana" />
          </SSelect>
        </SFormItem>
      </SForm>
      <SUpload :limit="3" />
    </div>

    <h3>Table</h3>
    <STable :data="tableData" :columns="tableColumns" border stripe hover select :num="true" />

    <h3>Pagination</h3>
    <SPagination
      :total="95"
      :current="currentPage"
      :page-size="10"
      :page-select="[10, 20, 50]"
      show-jump-search
      @update:current="currentPage = $event"
    />

    <h3>Tabs · TabsItem</h3>
    <STabs v-model="activeTab">
      <div class="sw-tabs__navs">
        <STabsItem label="First" name="first" />
        <STabsItem label="Second" name="second" />
      </div>
      <STabsItem label="First" name="first">The content of the first tab</STabsItem>
      <STabsItem label="Second" name="second">The content of the second tab</STabsItem>
    </STabs>

    <h3>Menu · MenuItem</h3>
    <SMenu default-active="1" style="width: 200px">
      <SMenuItem index="1">First entry</SMenuItem>
      <SMenuItem index="2">Second entry</SMenuItem>
      <SMenuItem index="3" disabled>Disabled entry</SMenuItem>
    </SMenu>

    <h3>Tree · TreeNode</h3>
    <STree :data="treeData" show-checkbox default-expand-all />
    <STree style="margin-top: 12px">
      <STreeNode label="Parent">
        <STreeNode label="Child" />
      </STreeNode>
    </STree>

    <h3>Steps · StepsItem</h3>
    <SSteps :current="2">
      <SStepsItem title="Step one" description="The first step" />
      <SStepsItem title="Step two" description="The second step" />
      <SStepsItem title="Step three" description="The third step" />
    </SSteps>

    <h3>Breadcrumb · Dropdown</h3>
    <div class="row">
      <SBreadcrumb separator="/">
        <SBreadcrumbItem>Home</SBreadcrumbItem>
        <SBreadcrumbItem>Components</SBreadcrumbItem>
        <SBreadcrumbItem>Dropdown</SBreadcrumbItem>
      </SBreadcrumb>
      <SDropdown trigger="click">
        <template #trigger>
          <SButton type="primary">Open the menu</SButton>
        </template>
        <SDropdownItem>First entry</SDropdownItem>
        <SDropdownItem disabled>Disabled entry</SDropdownItem>
      </SDropdown>
    </div>

    <h3>Alert · Divider · Space · Box · Layout</h3>
    <SAlert type="success" title="Success">The operation was successful.</SAlert>
    <SDivider />
    <SSpace>
      <SButton>One</SButton>
      <SButton>Two</SButton>
    </SSpace>
    <SBox border :padding="20">
      <p>A box with a border and some padding.</p>
    </SBox>
    <SLayout direction="vertical" style="margin-top: 12px">
      <div class="layout-top">Header</div>
      <div class="layout-body">Content</div>
    </SLayout>

    <h3>Tooltip · Ripple · Loading · Skeleton</h3>
    <div class="row">
      <STooltip content="A tooltip">
        <SButton>Hover me</SButton>
      </STooltip>
      <SRipple type="primary">
        <SButton>Ripple</SButton>
      </SRipple>
      <SLoading text="Loading..." />
      <SSkeleton :lines="3" style="width: 220px" />
    </div>

    <h3>Image · ImagePreview</h3>
    <div class="row">
      <SImage src="https://avatars.githubusercontent.com/u/1?v=4" :width="80" :height="80" round />
      <SImagePreview src="https://avatars.githubusercontent.com/u/1?v=4" />
    </div>

    <h3>Dialog · ConfirmBox · Message · Notification</h3>
    <div class="row">
      <SButton type="primary" @click="dialogVisible = true">Open the dialog</SButton>
      <SButton type="warning" @click="confirmVisible = true">Open the confirm box</SButton>
      <SButton type="success" @click="showSuccessMessage">Show a message</SButton>
      <SButton type="primary" @click="showInfoNotification">Show a notification</SButton>
    </div>

    <SDialog :visible.sync="dialogVisible" title="Dialog title" width="420">
      <p>This is the content of the dialog.</p>
      <template #footer>
        <SButton @click="dialogVisible = false">Cancel</SButton>
        <SButton type="primary" @click="dialogVisible = false">Confirm</SButton>
      </template>
    </SDialog>

    <SConfirmBox
      :show.sync="confirmVisible"
      title="Are you sure?"
      content="This action cannot be undone."
      :on-confirm="onConfirm"
    />

    <h3>Watermark · InfiniteScrolling · BackTop</h3>
    <SWatermark text="SimpleWidget" style="margin-bottom: 12px">
      <div class="watermark-box">A box with a watermark</div>
    </SWatermark>
    <SInfiniteScrolling :distance="20" style="height: 160px">
      <p v-for="n in 20" :key="n" class="scroll-row">Row {{ n }}</p>
      <template #loading>
        <span>Loading more...</span>
      </template>
    </SInfiniteScrolling>

    <SBackTop />
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { showMessage, showNotification } from '../../packages/index';

export default Vue.extend({
  name: 'App',
  data() {
    return {
      inputValue: '',
      passwordValue: '',
      searchValue: '',
      textareaValue: '',
      numberValue: 1,
      selectValue: '',
      checked: false,
      checkedGroup: ['Apple'],
      radioValue: '1',
      switchValue: false,
      sliderValue: 30,
      dateValue: '',
      calendarValue: new Date(),
      formModel: {
        name: '',
        fruit: ''
      },
      currentPage: 1,
      activeTab: 'first',
      dialogVisible: false,
      confirmVisible: false,
      tableData: [
        { name: 'Zhang San', age: 25, city: 'Beijing' },
        { name: 'Li Si', age: 30, city: 'Shanghai' },
        { name: 'Wang Wu', age: 28, city: 'Guangzhou' }
      ],
      tableColumns: [
        { key: 'name', title: 'Name', width: 120 },
        { key: 'age', title: 'Age', width: 100 },
        { key: 'city', title: 'City', width: 150 }
      ],
      treeData: [
        {
          label: 'Parent',
          children: [{ label: 'Child' }]
        },
        {
          label: 'Other',
          children: [{ label: 'Another child' }]
        }
      ]
    };
  },
  methods: {
    onSubmit() {
      showMessage({ message: 'Submitted', type: 'success' });
    },
    onTagClose() {
      showMessage({ message: 'The tag was closed', type: 'default' });
    },
    onConfirm() {
      showMessage({ message: 'Confirmed', type: 'primary' });
    },
    showSuccessMessage() {
      showMessage({ message: 'The operation was successful', type: 'success' });
    },
    showInfoNotification() {
      showNotification({
        title: 'Notification',
        message: 'This is a notification.',
        type: 'primary'
      });
    }
  }
});
</script>

<style>
#dev {
  padding: 20px 20px 80px;
  max-width: 960px;
}

#dev h2 {
  margin-bottom: 4px;
}

#dev h3 {
  margin: 28px 0 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid #eee;
}

#dev .intro {
  color: #666;
  font-size: 13px;
}

#dev .row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

#dev .row.column {
  flex-direction: column;
  align-items: flex-start;
}

#dev .watermark-box,
#dev .layout-top,
#dev .layout-body {
  padding: 16px;
  border: 1px solid #eee;
  background: #fafafa;
}

#dev .scroll-row {
  margin: 0;
  padding: 6px 0;
  border-bottom: 1px solid #f5f5f5;
}
</style>
