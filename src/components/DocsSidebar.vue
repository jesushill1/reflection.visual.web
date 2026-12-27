<template>
  <nav ref="nav" :aria-label="t('common.docs')" class="px-4 pb-4">
    <div class="sticky top-0 z-10 bg-white py-4">
      <RvInput
        v-model="filter"
        :placeholder="zh ? '筛选文档' : 'Filter docs'"
        :aria-label="zh ? '筛选文档' : 'Filter docs'"
        clearable
        size="sm"
        ><template #prefix><i class="bi bi-search text-sm" /></template
      ></RvInput>
    </div>
    <RvTree
      no-connectors
      v-if="filtered.length"
      v-model:expanded="expanded"
      :nodes="filtered"
      :label="t('common.docs')"
      :selected="route.path"
      class="[&_[role=treeitem]]:scroll-mt-[68px] [&_[role=treeitem]]:text-balance"
      @update:selected="go"
    />
    <p v-else class="mt-4 text-sm text-ink-500">{{ zh ? '没有匹配的文档' : 'No matches' }}</p>
  </nav>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { RvTree, RvInput, type RvTreeNode } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ nodes: RvTreeNode[] }>()

// Emits
const emit = defineEmits<{ navigate: [] }>()

// Constants
// Stores
const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()

// Refs
const expanded = ref<string[]>(['group0', 'group1'])
const filter = ref('')
const nav = ref<HTMLElement>()

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const filtered = computed(() =>
  props.nodes
    .map((n) =>
      n.label.toLowerCase().includes(filter.value.trim().toLowerCase())
        ? n
        : {
            ...n,
            children:
              n.children?.filter((c) =>
                c.label.toLowerCase().includes(filter.value.trim().toLowerCase()),
              ) ?? [],
          },
    )
    .filter((n) => n.children === undefined || n.children.length),
)

// Methods
function go(path: string) {
  router.push(path)
  emit('navigate')
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
watch(
  [() => route.path, filter],
  () => {
    const group = props.nodes.find((n) => n.children?.some((c) => c.id === route.path))
    if (filter.value) expanded.value = filtered.value.filter((n) => n.children).map((n) => n.id)
    else if (group && !expanded.value.includes(group.id)) expanded.value.push(group.id)
    if (!filter.value)
      nextTick(() =>
        nav.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }),
      )
  },
  { immediate: true },
)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
