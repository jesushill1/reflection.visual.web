<template>
  <ComponentPage title="Tabs" :description="copy.description" import-name="RvTabs">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.line" :description="copy.lineDesc" :code="lineCode">
          <RvTabs
            v-model="activeTab"
            :items="items"
            :aria-label="locale === 'zh' ? '项目设置' : 'Project settings'"
          />
        </DemoBlock>
        <DemoBlock :title="copy.segmented" :description="copy.segmentedDesc" :code="segmentCode">
          <div class="max-w-xl">
            <RvTabs
              v-model="activeSegment"
              :items="segmentItems"
              variant="segmented"
              :aria-label="locale === 'zh' ? '活动范围' : 'Activity range'"
            />
          </div>
        </DemoBlock>
        <div class="rounded-xl border border-primary-200 bg-primary-50 p-5">
          <h3 class="text-sm font-bold text-primary-700">{{ copy.keyboard }}</h3>
          <p class="mt-2 text-sm leading-6 text-ink-600">{{ copy.keyboardDesc }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <kbd
              v-for="key in ['←', '→', 'Home', 'End']"
              :key="key"
              class="font-mono rounded-md border border-primary-200 bg-white px-2.5 py-1 text-xs font-semibold text-ink-700 shadow-sm"
              >{{ key }}</kbd
            >
          </div>
        </div>
      </template>
      <template #api><ApiTable :rows="rows" component="tabs" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RvTabs, type RvTabItem } from '@/lib/reflection.visual.web'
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
const lineCode = `<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('overview')
const items = [
  { value: 'overview', label: 'Overview', content: 'Project health and activity.' },
  { value: 'members', label: 'Members', content: 'Manage workspace access.' },
  { value: 'archive', label: 'Archive', disabled: true },
]
<${'/'}script>

<RvTabs v-model="activeTab" :items="items" aria-label="Project settings" />`
const segmentCode = `<RvTabs
  v-model="activeSegment"
  :items="segmentItems"
  variant="segmented"
  aria-label="Activity range"
/>`

// Stores
const { locale } = useI18n()

// Refs
const activeTab = ref('overview')
const activeSegment = ref('daily')

// Functions
//==============================================================================
// Helpers
// Computed
const items = computed<RvTabItem[]>(() =>
  locale.value === 'zh'
    ? [
        { value: 'overview', label: '概览', content: '查看项目健康度、最近动态与团队活动。' },
        { value: 'members', label: '成员', content: '管理成员、角色与工作区访问权限。' },
        { value: 'billing', label: '账单', content: '查看当前方案、发票与付款记录。' },
        { value: 'archive', label: '归档', disabled: true },
      ]
    : [
        {
          value: 'overview',
          label: 'Overview',
          content: 'Review project health, recent updates, and team activity.',
        },
        {
          value: 'members',
          label: 'Members',
          content: 'Manage members, roles, and workspace access.',
        },
        {
          value: 'billing',
          label: 'Billing',
          content: 'Review your plan, invoices, and payment history.',
        },
        { value: 'archive', label: 'Archive', disabled: true },
      ],
)
const segmentItems = computed<RvTabItem[]>(() =>
  locale.value === 'zh'
    ? [
        { value: 'daily', label: '每日', content: '今天有 12 次更新，3 位成员参与协作。' },
        { value: 'weekly', label: '每周', content: '本周有 84 次更新，整体活跃度提升 18%。' },
        { value: 'monthly', label: '每月', content: '本月有 326 次更新，完成了 24 项任务。' },
      ]
    : [
        { value: 'daily', label: 'Daily', content: '12 updates today with 3 collaborators.' },
        {
          value: 'weekly',
          label: 'Weekly',
          content: '84 updates this week, with activity up 18%.',
        },
        {
          value: 'monthly',
          label: 'Monthly',
          content: '326 updates this month and 24 completed tasks.',
        },
      ],
)
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description:
          '标签页在同层级的视图之间切换，让相关内容保持上下文。支持禁用项、两种样式和完整键盘导航。',
        line: '经典边框标签',
        lineDesc:
          '选中项使用顶部圆角与边框，并通过白色底边连接内容区。适用于页面或设置区域的主要视图切换。',
        segmented: '分段标签',
        segmentedDesc: '适用于工具栏或局部内容的紧凑切换。',
        keyboard: '键盘操作',
        keyboardDesc: '聚焦标签后，使用左右方向键切换，Home / End 跳转至首尾。',
      }
    : {
        description:
          'Tabs switch between peer views while preserving context. They support disabled items, two styles, and complete keyboard navigation.',
        line: 'Classic bordered tabs',
        lineDesc:
          'The active tab uses rounded top corners and a white bottom edge that joins the content panel. Ideal for primary views within pages or settings.',
        segmented: 'Segmented tabs',
        segmentedDesc: 'Compact switching for toolbars or local content.',
        keyboard: 'Keyboard support',
        keyboardDesc:
          'Focus a tab and use Left / Right arrows to switch. Home / End move to the first or last tab.',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'modelValue',
          type: 'string',
          default: '必填',
          description: '当前激活标签的值，支持 v-model。',
        },
        {
          name: 'items',
          type: 'RvTabItem[]',
          default: '必填',
          description: '标签数组，包含 value、label、content 和 disabled。',
        },
        {
          name: 'variant',
          type: "'line' | 'segmented'",
          default: "'line'",
          description: '经典边框或分段控件样式。',
        },
        {
          name: 'ariaLabel',
          type: 'string',
          default: "'Tabs'",
          description: '标签列表的无障碍名称。',
        },
      ]
    : [
        {
          name: 'modelValue',
          type: 'string',
          default: 'Required',
          description: 'The active tab value with v-model support.',
        },
        {
          name: 'items',
          type: 'RvTabItem[]',
          default: 'Required',
          description: 'Tab items with value, label, content, and disabled fields.',
        },
        {
          name: 'variant',
          type: "'line' | 'segmented'",
          default: "'line'",
          description: 'Classic bordered or segmented control styling.',
        },
        {
          name: 'ariaLabel',
          type: 'string',
          default: "'Tabs'",
          description: 'Accessible name for the tab list.',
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
