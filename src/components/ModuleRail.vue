<template>
  <aside
    class="group/rail fixed inset-x-0 bottom-0 z-40 flex h-16 items-center border-t border-ink-200 bg-white sm:inset-x-auto sm:inset-y-0 sm:left-0 sm:h-auto sm:w-[60px] sm:flex-col sm:overflow-hidden sm:border-t-0 sm:border-r sm:pb-4 sm:transition-[width,box-shadow] sm:duration-200 sm:hover:w-[212px] sm:hover:shadow-xl sm:has-[:focus-visible]:w-[212px] sm:has-[:focus-visible]:shadow-xl"
  >
    <RouterLink
      to="/"
      aria-label="Reflection Visual"
      class="mb-5 hidden h-16 w-full shrink-0 items-center whitespace-nowrap sm:flex"
    >
      <span class="grid w-[60px] shrink-0 place-items-center"
        ><BrandMark class="size-[36px]!" /></span
      ><span class="text-[14px] font-extrabold">Reflection Visual</span>
    </RouterLink>
    <nav class="flex flex-1 sm:w-full sm:flex-col sm:gap-2">
      <RouterLink
        v-for="m in modules"
        :key="m.id"
        :to="m.path"
        :aria-current="active === m.id ? 'page' : undefined"
        :aria-label="zh ? m.zh : m.en"
        :class="[
          itemClass,
          active === m.id
            ? 'bg-primary-50 font-semibold text-primary-700'
            : 'text-ink-600 hover:bg-ink-100',
        ]"
      >
        <span
          v-if="active === m.id"
          class="absolute top-1/2 left-0 hidden h-6 w-[3px] -translate-y-1/2 rounded-full bg-primary-600 sm:block"
        />
        <i
          class="bi w-[44px] shrink-0 text-center text-xl leading-none"
          :class="'bi-' + m.icon + (active === m.id ? '-fill' : '')"
          aria-hidden="true"
        />
        <span
          class="sm:ml-2 sm:opacity-0 sm:transition-opacity sm:group-hover/rail:opacity-100 sm:group-has-[:focus-visible]/rail:opacity-100"
          >{{ zh ? m.zh : m.en }}</span
        >
      </RouterLink>
    </nav>
    <button
      :class="[itemClass, 'max-sm:w-1/4! max-sm:shrink-0 text-ink-600 hover:bg-ink-100']"
      @click="emit('settings')"
    >
      <i
        class="bi bi-gear w-[44px] shrink-0 text-center text-xl leading-none"
        aria-hidden="true"
      /><span
        class="sm:ml-2 sm:opacity-0 sm:group-hover/rail:opacity-100 sm:group-has-[:focus-visible]/rail:opacity-100"
        >{{ zh ? '设置' : 'Settings' }}</span
      >
    </button>
  </aside>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import BrandMark from './BrandMark.vue'

// Definitions
//==============================================================================
// Props
defineProps<{
  modules: { id: string; path: string; icon: string; zh: string; en: string }[]
  active: string
  zh: boolean
}>()

// Emits
const emit = defineEmits<{ settings: [] }>()

// Constants
const itemClass =
  'relative flex w-1/3 flex-col items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium whitespace-nowrap transition-colors sm:mx-[8px] sm:h-11 sm:w-[calc(100%-16px)] sm:flex-none sm:flex-row sm:justify-start sm:gap-0 sm:text-sm'

// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
