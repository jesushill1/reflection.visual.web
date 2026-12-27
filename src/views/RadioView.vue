<template>
  <ComponentPage title="Radio" :description="copy.description" import-name="RvRadio">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.group" :description="copy.groupDesc" :code="groupCode">
          <fieldset>
            <legend class="mb-2 text-sm font-bold text-ink-800">{{ copy.legend }}</legend>
            <RvRadio
              v-for="item in options"
              :key="item.value"
              v-model="density"
              name="density"
              :value="item.value"
              :label="item.label"
              :description="item.description"
            />
          </fieldset>
          <p class="mt-4 border-t border-ink-200 pt-4 text-xs text-ink-500" aria-live="polite">
            {{ copy.selected }}:
            <code class="font-mono font-semibold text-primary-700">{{ density }}</code>
          </p>
        </DemoBlock>
        <DemoBlock :title="copy.states" :description="copy.statesDesc" :code="stateCode">
          <fieldset>
            <legend class="mb-2 text-sm font-bold text-ink-800">{{ copy.planLegend }}</legend>
            <RvRadio v-model="plan" name="plan" value="personal" :label="copy.personal" />
            <RvRadio v-model="plan" name="plan" value="pro" :label="copy.professional" />
            <RvRadio
              v-model="plan"
              name="plan"
              value="enterprise"
              :label="copy.enterprise"
              disabled
            />
          </fieldset>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="rows" component="radio" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RvRadio } from '@/lib/reflection.visual.web'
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
const groupCode = `<script setup lang="ts">
import { ref } from 'vue'
const density = ref('comfortable')
<${'/'}script>

<RvRadio v-model="density" name="density" value="compact" label="Compact" />
<RvRadio v-model="density" name="density" value="comfortable" label="Comfortable" />
<RvRadio v-model="density" name="density" value="spacious" label="Spacious" />`
const stateCode = `<RvRadio v-model="plan" name="plan" value="personal" label="Personal" />
<RvRadio v-model="plan" name="plan" value="pro" label="Professional" />
<RvRadio v-model="plan" name="plan" value="enterprise" label="Enterprise" disabled />`

// Stores
const { locale } = useI18n()

// Refs
const density = ref('comfortable')
const plan = ref('pro')

// Functions
//==============================================================================
// Helpers
// Computed
const options = computed(() =>
  locale.value === 'zh'
    ? [
        { value: 'compact', label: '紧凑', description: '适合高密度数据界面' },
        { value: 'comfortable', label: '舒适', description: '平衡信息密度与阅读空间' },
        { value: 'spacious', label: '宽松', description: '为触控和内容展示留出更多空间' },
      ]
    : [
        { value: 'compact', label: 'Compact', description: 'For high-density data interfaces' },
        {
          value: 'comfortable',
          label: 'Comfortable',
          description: 'Balances density and reading space',
        },
        { value: 'spacious', label: 'Spacious', description: 'Extra room for touch and content' },
      ],
)
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description:
          '单选框用于在少量互斥选项中选择一个值。始终保留可见标签，并使用原生单选行为支持键盘与读屏软件。',
        group: '单选分组',
        groupDesc: '相同 name 的原生输入框构成一组，可直接使用方向键切换。',
        legend: '界面密度',
        selected: '已选择',
        states: '状态',
        statesDesc: '禁用状态保留当前值，同时明确告知该选项不可操作。',
        planLegend: '订阅方案',
        personal: '个人版',
        professional: '专业版',
        enterprise: '企业版（暂不可用）',
      }
    : {
        description:
          'Radio buttons select one value from a small set of mutually exclusive options. Visible labels and native behavior support keyboards and screen readers.',
        group: 'Radio group',
        groupDesc: 'Native inputs sharing a name form a group with built-in arrow-key navigation.',
        legend: 'Interface density',
        selected: 'Selected',
        states: 'States',
        statesDesc:
          'Disabled options retain their value while making it clear that they cannot be changed.',
        planLegend: 'Subscription plan',
        personal: 'Personal',
        professional: 'Professional',
        enterprise: 'Enterprise (unavailable)',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'modelValue',
          type: 'string | number | boolean | null',
          default: 'null',
          description: '当前分组的值，支持 v-model。',
        },
        {
          name: 'value',
          type: 'string | number | boolean',
          default: '必填',
          description: '此选项被选中时同步的值。',
        },
        { name: 'label', type: 'string', default: '—', description: '选项的主要可见标签。' },
        {
          name: 'description',
          type: 'string',
          default: '—',
          description: '位于标签下方的补充说明。',
        },
        {
          name: 'name',
          type: 'string',
          default: '—',
          description: '原生分组名称，同组选项应保持一致。',
        },
        { name: 'disabled', type: 'boolean', default: 'false', description: '禁用当前选项。' },
      ]
    : [
        {
          name: 'modelValue',
          type: 'string | number | boolean | null',
          default: 'null',
          description: 'The group value with v-model support.',
        },
        {
          name: 'value',
          type: 'string | number | boolean',
          default: 'Required',
          description: 'The value emitted when this option is selected.',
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
          name: 'name',
          type: 'string',
          default: '—',
          description: 'Native group name, shared by options in a group.',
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
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
