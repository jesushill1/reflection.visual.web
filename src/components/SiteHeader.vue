<template>
  <RvAppBar class="sticky top-0 z-30 h-16 bg-white/95! backdrop-blur-lg sm:px-7 lg:px-10">
    <template #start>
      <button
        v-if="docs"
        class="size-9 shrink-0 rounded-md hover:bg-ink-100 lg:hidden"
        :aria-label="t('common.openMenu')"
        @click="emit('panel', 'tree')"
      >
        <i class="bi bi-list text-xl" />
      </button>
    </template>
    <RvBreadcrumbs
      class="max-sm:[&>:nth-last-child(n+4)]:hidden max-sm:[&_a]:shrink-0"
      :items="items"
      :label="zh ? '面包屑' : 'Breadcrumbs'"
      @navigate="navigate"
    />
    <template #end>
      <div class="flex shrink-0 items-center gap-0.5 sm:gap-2">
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
    </template>
  </RvAppBar>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { RvAppBar, RvBreadcrumbs } from '@/lib/reflection.visual.web'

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
