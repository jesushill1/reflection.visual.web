<template>
  <ComponentPage title="Checkbox" :description="copy.description" import-name="RvCheckbox">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.group" :description="copy.groupDesc" :code="groupCode">
          <RvCheckbox
            :model-value="allSelected"
            :indeterminate="indeterminate"
            :label="copy.selectAll"
            @update:model-value="toggleAll"
          />
          <div class="ml-8 border-l border-ink-200 pl-4">
            <RvCheckbox
              v-for="key in optionValues"
              :key="key"
              v-model="preferences[key]"
              :label="labels[key]"
            />
          </div>
          <p class="mt-4 text-xs text-ink-500" aria-live="polite">
            <span class="font-bold text-primary-700">{{ selectedCount }}</span> /
            {{ optionValues.length }} {{ copy.count }}
          </p>
        </DemoBlock>
        <DemoBlock :title="copy.states" :description="copy.statesDesc" :code="stateCode">
          <RvCheckbox v-model="checked.terms" :label="copy.terms" />
          <RvCheckbox v-model="checked.disabled" :label="copy.disabled" disabled />
          <RvCheckbox :model-value="true" :label="copy.disabledChecked" disabled />
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="rows" component="checkbox" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { RvCheckbox } from '@/lib/reflection.visual.web'
import ComponentPage from '@/components/ComponentPage.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import DocsSections from '@/components/DocsSections.vue'
import ApiTable from '@/components/ApiTable.vue'
import type { ApiRow } from '@/components/api-content'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const preferences = reactive<Record<string, boolean>>({
  updates: true,
  reports: true,
  marketing: false,
})
const checked = reactive({ terms: true, disabled: false })
const optionValues = ['updates', 'reports', 'marketing']
const groupCode = `<RvCheckbox
  :model-value="allSelected"
  :indeterminate="indeterminate"
  label="Receive all emails"
  @update:model-value="toggleAll"
/>
<RvCheckbox v-model="preferences.updates" label="Product updates" />
<RvCheckbox v-model="preferences.reports" label="Weekly reports" />
<RvCheckbox v-model="preferences.marketing" label="Events and offers" />`
const stateCode = `<RvCheckbox v-model="terms" label="Accept the terms" />
<RvCheckbox v-model="disabled" label="Managed by your organization" disabled />
<RvCheckbox :model-value="true" label="Security verification is enforced" disabled />`

// Stores
const { locale } = useI18n()

// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const selectedCount = computed(() => optionValues.filter((key) => preferences[key]).length)
const allSelected = computed(() => selectedCount.value === optionValues.length)
const indeterminate = computed(() => selectedCount.value > 0 && !allSelected.value)
const labels = computed<Record<string, string>>(() =>
  locale.value === 'zh'
    ? { updates: '产品更新', reports: '每周报告', marketing: '活动与优惠' }
    : { updates: 'Product updates', reports: 'Weekly reports', marketing: 'Events and offers' },
)
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description:
          '复选框用于选择一个或多个独立选项，也可切换单个布尔设置。半选状态适合表达分组中的部分选择。',
        group: '分组与半选',
        groupDesc: '父级复选框可全选或清空分组；只选择部分子项时自动进入半选状态。',
        selectAll: '接收所有邮件',
        count: '项已选择',
        states: '选中与禁用',
        statesDesc: '状态变化保留原生焦点与清晰的视觉反馈。',
        terms: '我已阅读并同意使用条款',
        disabled: '此设置由组织管理',
        disabledChecked: '强制启用安全验证',
      }
    : {
        description:
          'Checkboxes select one or more independent options or toggle a boolean setting. Indeterminate state represents partial group selection.',
        group: 'Groups and indeterminate',
        groupDesc:
          'The parent selects or clears the group. Selecting only some children automatically sets indeterminate state.',
        selectAll: 'Receive all emails',
        count: 'selected',
        states: 'Checked and disabled',
        statesDesc: 'State changes retain native focus and clear visual feedback.',
        terms: 'I have read and accept the terms',
        disabled: 'This setting is managed by your organization',
        disabledChecked: 'Security verification is enforced',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'modelValue',
          type: 'boolean',
          default: 'false',
          description: '选中状态，支持 v-model。',
        },
        { name: 'label', type: 'string', default: '—', description: '选项的主要可见标签。' },
        {
          name: 'description',
          type: 'string',
          default: '—',
          description: '位于标签下方的补充说明。',
        },
        {
          name: 'indeterminate',
          type: 'boolean',
          default: 'false',
          description: '显示半选标记，用于部分选中的分组。',
        },
        { name: 'disabled', type: 'boolean', default: 'false', description: '禁用当前选项。' },
      ]
    : [
        {
          name: 'modelValue',
          type: 'boolean',
          default: 'false',
          description: 'Checked state with v-model support.',
        },
        {
          name: 'label',
          type: 'string',
          default: '—',
          description: 'The primary visible option label.',
        },
        {
          name: 'description',
          type: 'string',
          default: '—',
          description: 'Supplemental text below the label.',
        },
        {
          name: 'indeterminate',
          type: 'boolean',
          default: 'false',
          description: 'Shows the indeterminate mark for partial group selection.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables this option.',
        },
      ],
)

// Methods
function toggleAll(value: boolean) {
  optionValues.forEach((key) => (preferences[key] = value))
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
