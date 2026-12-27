<template>
  <header
    class="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-ink-200 bg-white/95 px-4 backdrop-blur-lg sm:px-7 lg:px-10"
  >
    <button
      v-if="docs"
      class="size-9 shrink-0 rounded-md hover:bg-ink-100 lg:hidden"
      :aria-label="t('common.openMenu')"
      @click="emit('panel', 'tree')"
    >
      <i class="bi bi-list text-xl" />
    </button>
    <RvBreadcrumbs
      class="max-sm:[&>:nth-last-child(n+4)]:hidden max-sm:[&_a]:shrink-0"
      :items="items"
      :label="zh ? '面包屑' : 'Breadcrumbs'"
      @navigate="navigate"
    />
    <div class="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-2">
      <button
        v-for="item in actions"
        :key="item.key"
        class="grid size-9 place-items-center rounded-lg text-[19px] text-ink-700 transition-colors hover:bg-ink-100 sm:size-10"
        :title="item.label"
        :aria-label="item.label"
        @click="emit('panel', item.key)"
      >
        <i :class="['bi', item.icon]" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { RvBreadcrumbs } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
defineProps<{ items: { label: string; href?: string }[]; docs: boolean }>()

// Emits
const emit = defineEmits<{ panel: [value: string] }>()

// Constants
// Stores
const { locale, t } = useI18n()
const router = useRouter()

// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const actions = computed(() => [
  { key: 'user', icon: 'bi-person-circle', label: zh.value ? '用户' : 'User' },
  { key: 'search', icon: 'bi-search', label: zh.value ? '搜索 (Ctrl + K)' : 'Search (Ctrl + K)' },
  { key: 'help', icon: 'bi-question-circle', label: zh.value ? '帮助' : 'Help' },
])

// Methods
function navigate(event: MouseEvent, href: string) {
  event.preventDefault()
  router.push(href)
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
