<template>
  <div class="mx-auto max-w-6xl px-4 py-9 sm:px-8">
    <h1 class="mb-2 text-3xl font-bold">{{ zh ? '组合示例' : 'Examples' }}</h1>
    <p class="mb-8 text-ink-500">
      {{
        zh
          ? '试着新建一条任务，再用表格排序、筛选或更新进度。'
          : 'Create a task, then sort, filter or update its status.'
      }}
    </p>
    <RvCard>
      <template #header
        ><div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-lg">{{ zh ? '项目任务' : 'Project tasks' }}</h2>
          <RvButton size="sm" @click="show = true"
            ><template #leading><i class="bi bi-plus-lg" /></template
            >{{ zh ? '新建任务' : 'New task' }}</RvButton
          >
        </div></template
      >
      <div class="space-y-5 p-5">
        <div class="flex items-center gap-3 text-sm">
          <RvLinearProgress :value="done / tasks.length" rounded /><span class="shrink-0"
            >{{ done }} / {{ tasks.length }} {{ zh ? '已完成' : 'completed' }}</span
          >
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <div class="w-full sm:w-60">
            <RvInput
              v-model="filter"
              size="sm"
              clearable
              :aria-label="zh ? '查找任务' : 'Filter'"
              :placeholder="zh ? '查找任务' : 'Find tasks'"
            />
          </div>
          <RvSwitch v-model="pending" :label="zh ? '仅显示未完成' : 'Pending only'" />
        </div>
        <RvTable
          :rows="filtered"
          :pagination="{ page, rowsPerPage }"
          :columns="columns"
          :no-data-label="zh ? '没有匹配的任务' : 'No matching tasks'"
        >
          <template #body-cell="{ row, col, value }">
            <RvCheckbox
              v-if="col.name === 'title'"
              :model-value="Boolean(row.done)"
              :label="String(value)"
              @update:model-value="setDone(Number(row.id), $event)"
            />
            <RvBadge v-else-if="col.name === 'done'" :color="value ? 'positive' : 'primary'">{{
              value ? (zh ? '已完成' : 'Done') : zh ? '进行中' : 'Active'
            }}</RvBadge>
            <template v-else>{{ value }}</template>
          </template></RvTable
        >
        <RvPagination v-if="pages > 1" v-model="page" :max="pages" />
      </div>
    </RvCard>
    <RvDialog
      :close-label="zh ? '关闭' : 'Close'"
      v-model="show"
      :label="zh ? '新建任务' : 'New task'"
      @hide="title = ''"
    >
      <form class="space-y-5" @submit.prevent="add">
        <RvInput
          v-model="title"
          :label="zh ? '任务名称' : 'Task name'"
          required
          maxlength="80"
          pattern=".*\S.*"
          autofocus
        />
        <div class="block text-sm font-semibold">
          <span class="mb-2 block">{{ zh ? '类型' : 'Type' }}</span><RvSelect
            :aria-label="zh ? '类型' : 'Type'"
            v-model="type"
            :options="['Design', 'Vue', 'QA']"
          />
        </div>
        <div class="flex justify-end gap-2">
          <RvButton variant="outline" @click="show = false">{{
            zh ? '取消' : 'Cancel'
          }}</RvButton><RvButton type="submit" :disabled="!title.trim()">{{
            zh ? '添加' : 'Add'
          }}</RvButton>
        </div>
      </form></RvDialog
    >
    <h2 class="mt-8 mb-4 text-lg font-bold">{{ zh ? '使用的组件' : 'Components used' }}</h2>
    <div class="flex flex-wrap gap-3">
      <RouterLink
        v-for="key in used"
        :key="key"
        :to="'/components/' + key"
        class="rounded-md border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-primary-700 capitalize hover:border-primary-500"
        >{{ key.replace('-', ' ') }} ↗</RouterLink
      >
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  RvCard,
  RvDialog,
  RvSelect,
  RvCheckbox,
  RvInput,
  RvTable,
  RvButton,
  RvSwitch,
  RvLinearProgress,
  RvPagination,
  RvBadge,
} from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const rowsPerPage = 5
const used = [
  'card',
  'dialog',
  'select',
  'checkbox',
  'input',
  'table',
  'button',
  'switch',
  'linear-progress',
  'pagination',
  'badge',
]

// Stores
const { locale } = useI18n()

// Refs
const tasks = ref([
  { id: 1, title: 'Button', type: 'Vue', done: true },
  { id: 2, title: 'Select', type: 'Design', done: false },
  { id: 3, title: 'Tree', type: 'QA', done: false },
  { id: 4, title: 'Avatar', type: 'Design', done: true },
  { id: 5, title: 'Tabs', type: 'Vue', done: false },
  { id: 6, title: 'Switch', type: 'QA', done: true },
])
const filter = ref(''),
  title = ref(''),
  type = ref('Vue'),
  show = ref(false),
  pending = ref(false),
  page = ref(1)

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const done = computed(() => tasks.value.filter((t) => t.done).length)
const filtered = computed(() =>
  tasks.value.filter(
    (t) =>
      (!pending.value || !t.done) && t.title.toLowerCase().includes(filter.value.toLowerCase()),
  ),
)
const pages = computed(() => Math.ceil(filtered.value.length / rowsPerPage))

const columns = computed(() => [
  { name: 'title', label: zh.value ? '任务' : 'Task', sortable: true },
  { name: 'type', label: zh.value ? '类型' : 'Type', sortable: true },
  { name: 'done', label: zh.value ? '状态' : 'Status', sortable: true },
])

// Methods
function add() {
  if (!title.value.trim()) return
  tasks.value.unshift({
    id: tasks.value.length + 1,
    title: title.value.trim(),
    type: type.value,
    done: false,
  })
  show.value = false
  filter.value = ''
  page.value = 1
}
function setDone(id: number, value: boolean) {
  const task = tasks.value.find((t) => t.id === id)
  if (task) task.done = value
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
watch([filter, pending], () => (page.value = 1))
watch(pages, () => (page.value = Math.max(1, Math.min(page.value, pages.value))))
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
