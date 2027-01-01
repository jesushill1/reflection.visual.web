<template>
  <div class="overflow-x-auto rounded-lg border border-ink-200 bg-white">
    <table
      class="w-full text-left text-sm"
      :class="[
        dense ? '[&_th]:px-2 [&_th]:py-1 [&_td]:px-2 [&_td]:py-1' : '',
        striped ? '[&_tbody_tr:nth-child(even)]:bg-ink-50' : '',
      ]"
    >
      <thead class="bg-ink-50 text-ink-600">
        <tr>
          <th
            v-for="col in columns"
            :key="col.name"
            :aria-sort="order === col.name ? (desc ? 'descending' : 'ascending') : undefined"
            class="px-3 py-2 font-semibold"
          >
            <button v-if="col.sortable" type="button" @click="sort(col.name)">
              {{ col.label }}
              <i
                aria-hidden="true"
                class="bi text-xs"
                :class="
                  order === col.name ? (desc ? 'bi-arrow-down' : 'bi-arrow-up') : 'bi-arrow-down-up'
                "
              /></button
            ><template v-else>{{ col.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in pageRows"
          :key="String(row[rowKey])"
          class="border-t border-ink-200 hover:bg-ink-50"
        >
          <td v-for="col in columns" :key="col.name" class="px-3 py-2">
            <slot name="body-cell" :row="row" :col="col" :value="row[col.name]">{{
              row[col.name]
            }}</slot>
          </td>
        </tr>
        <tr v-if="!pageRows.length">
          <td :colspan="columns.length" class="p-4 text-center text-ink-500">{{ noDataLabel }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvTable' })
const props = withDefaults(
  defineProps<{
    dense?: boolean
    striped?: boolean
    rows: Record<string, unknown>[]
    columns: { name: string; label: string; sortable?: boolean }[]
    rowKey?: string
    noDataLabel?: string
    pagination?: { page: number; rowsPerPage: number }
  }>(),
  { rowKey: 'id', noDataLabel: 'No data' },
)

// Emits
// Constants
// Stores
// Refs
const order = ref('')
const desc = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
const sorted = computed(() =>
  order.value
    ? [...props.rows].sort(
        (a, b) =>
          String(a[order.value]).localeCompare(String(b[order.value]), undefined, {
            numeric: true,
          }) * (desc.value ? -1 : 1),
      )
    : props.rows,
)

const pageRows = computed(() => {
  const { page = 1, rowsPerPage = 0 } = props.pagination ?? {}
  if (rowsPerPage <= 0) return sorted.value
  const start = (Math.max(1, page) - 1) * rowsPerPage
  return sorted.value.slice(start, start + rowsPerPage)
})

// Methods
function sort(name: string) {
  desc.value = order.value === name && !desc.value
  order.value = name
}
defineExpose({ sort })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
