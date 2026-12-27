<template>
  <component v-if="basic" :is="basic.component" />
  <div v-else-if="control === 'button'" class="flex items-center gap-3">
    <RvButton size="sm" icon="plus-lg" @click="count++"
      >{{ zh ? '新建' : 'New' }}{{ count ? ' ' + count : '' }}</RvButton
    ><RvButton size="sm" variant="outline" @click="count = 0">{{
      zh ? '取消' : 'Cancel'
    }}</RvButton>
  </div>
  <div v-else-if="control === 'input'" class="w-full max-w-52">
    <RvInput
      v-model="text"
      size="sm"
      clearable
      :aria-label="zh ? '输入框' : 'Input'"
      :placeholder="zh ? '请输入内容' : 'Enter text'"
      ><template #prefix><i class="bi bi-pencil text-sm" /></template
    ></RvInput>
  </div>
  <div v-else-if="control === 'switch'" class="flex gap-6">
    <RvSwitch v-model="checked" aria-label="A" /><RvSwitch v-model="second" aria-label="B" />
  </div>
  <div v-else-if="control === 'slider'" class="flex w-full max-w-52 items-center gap-3">
    <RvSlider v-model="amount" aria-label="Slider" /><span
      class="min-w-6 text-sm font-semibold text-ink-600 tabular-nums"
      >{{ amount }}</span
    >
  </div>
  <div v-else-if="control === 'checkbox'" class="flex items-center gap-5">
    <RvCheckbox v-model="checked" :label="option + ' A'" /><RvCheckbox
      v-model="second"
      :label="option + ' B'"
    />
  </div>
  <div v-else-if="control === 'radio'" class="flex items-center gap-5">
    <RvRadio
      v-for="v in ['A', 'B']"
      :key="v"
      v-model="choice"
      :name="id"
      :value="v"
      :label="option + ' ' + v"
    />
  </div>
  <div v-else-if="control === 'select'" class="w-full max-w-52">
    <RvSelect
      v-model="selection"
      :aria-label="option"
      :placeholder="zh ? '请选择' : 'Select'"
      :options="['Vue', 'React', 'Angular']"
    />
  </div>
  <RvRating v-else-if="control === 'rating'" v-model="rating" aria-label="Rating" />
  <div v-else-if="control === 'badge'" class="flex gap-2">
    <RvBadge rounded>{{ zh ? '默认' : 'Default' }}</RvBadge><RvBadge rounded color="positive">{{
      zh ? '成功' : 'Success'
    }}</RvBadge
    ><RvBadge rounded color="warning">{{ zh ? '警告' : 'Alert' }}</RvBadge>
  </div>
  <div v-else-if="control === 'avatar'" class="flex items-center gap-3">
    <RvAvatar size="sm" /><RvAvatar>RV</RvAvatar
    ><RvAvatar size="lg" class="bg-violet-100! text-violet-700!">JD</RvAvatar>
  </div>
  <div v-else-if="control === 'chip'" class="flex items-center gap-2">
    <RvChip>Vue 3</RvChip><RvChip v-model="checked" removable>TypeScript</RvChip
    ><button v-if="!checked" class="text-primary-600" aria-label="Reset" @click="checked = true">
      <i class="bi bi-arrow-counterclockwise" />
    </button>
  </div>
  <div v-else-if="control === 'linear-progress'" class="flex w-full max-w-52 items-center gap-3">
    <RvLinearProgress rounded :value="0.72" /><span class="text-sm">72%</span>
  </div>
  <div v-else-if="control === 'tabs'" class="max-w-full">
    <RvTabs
      v-model="tab"
      variant="segmented"
      :items="[
        { value: 'a', label: zh ? '概览' : 'Info' },
        { value: 'b', label: zh ? '详情' : 'Details' },
        { value: 'c', label: zh ? '更多' : 'More' },
      ]"
    />
  </div>
  <RvBreadcrumbs
    v-else-if="control === 'breadcrumbs'"
    :items="[
      { label: zh ? '文档' : 'Docs', href: '/document' },
      { label: zh ? '组件' : 'UI', href: '/' },
      { label: 'Button' },
    ]"
  />
  <RvPagination v-else-if="control === 'pagination'" v-model="page" :max="8" :max-pages="3" />
  <RvTree
    v-else-if="control === 'tree'"
    v-model:selected="selected"
    v-model:expanded="expanded"
    :nodes="[
      { id: 'ui', label: zh ? '组件' : 'Controls', children: [{ id: 'button', label: 'Button' }] },
    ]"
    class="w-44"
  />
  <RvCard v-else-if="control === 'card'" class="w-44 p-3 text-sm"
    ><i class="bi bi-layers mr-2 text-primary-600" />Reflection Visual</RvCard
  >
  <RvTable
    v-else-if="control === 'table'"
    :columns="[
      { name: 'name', label: zh ? '名称' : 'Name', sortable: true },
      { name: 'size', label: zh ? '版本' : 'Version' },
    ]"
    :rows="[
      { id: 1, name: 'Vue', size: '3.5' },
      { id: 2, name: 'Tailwind', size: '4.3' },
    ]"
  />
  <RvExpansionItem
    v-else-if="control === 'expansion-item'"
    class="w-full max-w-52"
    :label="zh ? '技术栈' : 'Tech stack'"
    >Vue 3 · Tailwind CSS</RvExpansionItem
  >
  <div v-else-if="control === 'separator'" class="flex items-center gap-4 text-sm">
    <span>Vue 3</span><RvSeparator vertical /><span>Tailwind CSS</span>
  </div>
  <template v-else-if="control === 'dialog'"
    ><RvButton variant="outline" size="sm" @click="show = true">{{
      zh ? '打开对话框' : 'Open dialog'
    }}</RvButton
    ><RvDialog v-model="show" label="Reflection Visual"
      ><p class="mb-6">{{ zh ? '这是一个对话框示例。' : 'This is a sample dialog.' }}</p>
      <RvButton @click="show = false">{{ zh ? '确定' : 'OK' }}</RvButton></RvDialog
    ></template
  >
  <RvBanner v-else-if="control === 'banner'" color="positive">{{
    zh ? '更改已保存' : 'Changes saved'
  }}</RvBanner>
  <RvSpinner v-else-if="control === 'spinner'" />
  <div v-else-if="control === 'skeleton'" class="flex w-full max-w-48 items-center gap-3">
    <RvSkeleton type="circle" />
    <div class="flex-1 space-y-2"><RvSkeleton /><RvSkeleton class="max-w-2/3" /></div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { example } from '@/examples'
import { components, type ControlKey } from '@/catalog'
import {
  RvButton,
  RvInput,
  RvSwitch,
  RvSlider,
  RvCheckbox,
  RvRadio,
  RvSelect,
  RvRating,
  RvBadge,
  RvAvatar,
  RvChip,
  RvLinearProgress,
  RvTabs,
  RvBreadcrumbs,
  RvPagination,
  RvTree,
  RvCard,
  RvTable,
  RvExpansionItem,
  RvSeparator,
  RvDialog,
  RvBanner,
  RvSpinner,
  RvSkeleton,
} from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ control: ControlKey }>()

// Emits
// Constants
// Stores
const { locale } = useI18n()

// Refs
const id = useId()
const checked = ref(true),
  second = ref(false),
  choice = ref('A'),
  amount = ref(65),
  rating = ref(4),
  text = ref(''),
  selection = ref(''),
  page = ref(2),
  tab = ref('a'),
  selected = ref('button'),
  expanded = ref(['ui']),
  count = ref(0),
  show = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
const basic = computed(() =>
  example(components.find((c) => c.key === props.control)!.name, 'basic'),
)
const zh = computed(() => locale.value === 'zh')
const option = computed(() => (zh.value ? '选项' : 'Option'))

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
