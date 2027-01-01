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
          <RvTabs
            class="max-w-xl"
            v-model="activeSegment"
            :items="segmentItems"
            variant="segmented"
            :aria-label="locale === 'zh' ? '活动范围' : 'Activity range'"
          />
        </DemoBlock>
        <DemoBlock
          v-if="dropdownDemo"
          :title="copy.underline"
          :description="copy.underlineDesc"
          :code="dropdownDemo.source"
        >
          <component :is="dropdownDemo.component" />
        </DemoBlock>
        <div class="rounded-xl border border-primary-200 bg-primary-50 p-5">
          <h3 class="text-sm font-bold text-primary-700">{{ copy.keyboard }}</h3>
          <p class="mt-2 text-sm leading-6 text-ink-600">{{ copy.keyboardDesc }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <kbd
              v-for="key in ['←', '→', '↑', '↓', 'Home', 'End']"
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
import { example } from '@/examples'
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
const dropdownDemo = example('TabsDropdown', 'basic')
const lineCode = `<script setup lang="ts">
import { ref } from 'vue'
import { RvTabs } from '@/lib/reflection.visual.web'
const activeTab = ref('overview')
const items = [
  { value: 'overview', label: 'Overview', content: 'Project health and activity.' },
  { value: 'members', label: 'Members', icon: 'people', badge: 3, content: 'Manage workspace access.' },
  { value: 'billing', label: 'Billing', content: 'Review your invoices.' },
  { value: 'archive', label: 'Archive', disabled: true },
]
<${'/'}script>

<template>
  <RvTabs v-model="activeTab" :items="items" aria-label="Project settings" />
</template>`
const segmentCode = `<script setup lang="ts">
import { ref } from 'vue'
import { RvTabs } from '@/lib/reflection.visual.web'
const activeSegment = ref('daily')
const segmentItems = [
  { value: 'daily', label: 'Daily', content: '12 updates today.' },
  { value: 'weekly', label: 'Weekly', content: '84 updates this week.' },
  { value: 'monthly', label: 'Monthly', content: '326 updates this month.' },
]
<${'/'}script>

<template>
  <RvTabs v-model="activeSegment" :items="segmentItems" variant="segmented" aria-label="Activity range" />
</template>`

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
        {
          value: 'members',
          label: '成员',
          icon: 'people',
          badge: 3,
          content: '管理成员、角色与工作区访问权限。',
        },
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
          icon: 'people',
          badge: 3,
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
          '在当前页面切换内容面板。三种样式均支持纵向排列、图标与徽标。复杂内容可用默认插槽，也可以让 RvTabs 和 RvTabPanels 共用同一个 v-model。页面导航请使用 RvNavbar 或 RvNavigationRail。',
        line: '经典边框标签',
        lineDesc: '选中标签的底部开放，与面板相连。简单文本可以直接写在 items[].content 中。',
        segmented: '分段标签',
        segmentedDesc: '适用于工具栏或局部内容的紧凑切换。',
        underline: '底部指示线、下拉菜单与独立面板',
        underlineDesc:
          '首尾插槽固定在滚动区域外。空间不足时，下拉菜单列出所有标签。试着选中 Settings，或点击右侧齿轮切换到设置面板。',
        keyboard: '键盘操作',
        keyboardDesc:
          '横向使用 ← / →，纵向使用 ↑ / ↓，循环切换并跳过禁用项。Home / End 跳到首个或末个可用标签。',
      }
    : {
        description:
          'Switch panels within a page. All three styles support vertical layout, icons and badges. Use the default slot for custom controls or share a v-model with RvTabPanels. For page navigation use RvNavbar or RvNavigationRail.',
        line: 'Classic bordered tabs',
        lineDesc:
          'The active tab opens into the panel without a bottom border. Set items[].content for plain text.',
        segmented: 'Segmented tabs',
        segmentedDesc: 'Compact switching for toolbars or local content.',
        underline: 'Underline, dropdown and separate panels',
        underlineDesc:
          'The start and end slots stay fixed as tabs scroll. When space runs out, the menu lists every tab. Choose Settings or click the gear to open the input panel.',
        keyboard: 'Keyboard support',
        keyboardDesc:
          'Use Left / Right for horizontal tabs and Up / Down for vertical tabs. Arrows wrap and skip disabled tabs. Home / End select the first or last enabled tab.',
      },
)
const rows = computed<ApiRow[]>(() => {
  const zh = locale.value === 'zh'
  return [
    {
      name: 'modelValue',
      type: 'string',
      default: zh ? '必填' : 'Required',
      description: zh
        ? '当前激活标签的 value，支持 v-model。'
        : 'Active tab value, bound with v-model.',
    },
    {
      name: 'items',
      type: 'RvTabItem[]',
      default: zh ? '必填' : 'Required',
      description: zh
        ? '每项需要唯一的 value 和显示文字 label。'
        : 'Each tab needs a unique value and a label.',
    },
    {
      name: 'items[].icon',
      type: 'string',
      default: '—',
      description: zh
        ? '标签文字前的 Bootstrap Icons 图标名。'
        : 'Bootstrap Icons name shown before the label.',
    },
    {
      name: 'items[].badge',
      type: 'string | number',
      default: '—',
      description: zh
        ? '标签末尾的文字或数字徽标，包含 0。省略时隐藏。'
        : 'Trailing text or numeric badge, including zero. Omit to hide.',
    },
    {
      name: 'items[].content',
      type: 'string',
      default: '—',
      description: zh
        ? '省略 group 和默认插槽时显示的内嵌面板文本。'
        : 'Inline text when group and the default slot are omitted.',
    },
    {
      name: 'items[].disabled',
      type: 'boolean',
      default: 'false',
      description: zh
        ? '禁止点击，键盘导航时跳过。'
        : 'Prevent clicks and skip this tab during keyboard navigation.',
    },
    {
      name: 'vertical',
      type: 'boolean',
      default: 'false',
      description: zh
        ? '标签纵排。设置容器高度后可纵向滚动，指示线移至右侧。'
        : 'Stack tabs with the indicator on the right. Constrain the height to enable vertical scrolling.',
    },
    {
      name: 'variant',
      type: "'line' | 'segmented' | 'underline'",
      default: "'line'",
      description: zh
        ? '标签式、分段式或底部指示线式。'
        : 'Bordered, segmented or underlined tabs.',
    },
    {
      name: 'dropdown',
      type: "boolean | 'auto'",
      default: "'auto'",
      description: zh
        ? 'auto 在溢出时显示全部标签菜单，true 始终显示，false 仅滚动。选中后自动滚到对应标签。'
        : 'Show the all-tabs menu on overflow (auto), always (true) or never (false). The selected tab scrolls into view.',
    },
    {
      name: 'dropdownLabel',
      type: 'string',
      default: "'All tabs'",
      description: zh
        ? '下拉按钮提示和菜单的无障碍名称。'
        : 'Tooltip and accessible name for the menu and its trigger.',
    },
    {
      name: 'group',
      type: 'string',
      default: '—',
      description: zh
        ? '与独立 RvTabPanels 共用的唯一标识，用于无障碍关联。设置后忽略 items[].content，省略默认插槽即可单独显示标签栏。'
        : 'Share a unique ID with RvTabPanels to link ARIA attributes. Ignores items[].content. Omit the default slot for a standalone strip.',
    },
    {
      name: 'ariaLabel',
      type: 'string',
      default: "'Tabs'",
      description: zh ? '标签列表的无障碍名称。' : 'Accessible name for the tab list.',
    },
  ]
})

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
