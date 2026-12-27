<template>
  <article class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
    <header class="mb-10 border-b border-ink-200 pb-9">
      <div class="mb-4 flex items-center gap-2 text-xs font-semibold text-ink-500">
        <span class="rounded-md bg-primary-100 px-2 py-1 text-primary-700">Vue 3</span>
        <span>·</span>
        <span>Reflection Visual</span>
      </div>
      <h1 class="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{{ title }}</h1>
      <p class="mt-4 max-w-3xl text-base leading-7 text-ink-600 sm:text-lg">{{ description }}</p>
      <div
        class="mt-6 flex max-w-full items-center gap-2 overflow-hidden rounded-lg border border-ink-200 bg-ink-100 py-2 pl-3"
      >
        <code
          class="font-mono min-w-0 flex-1 overflow-x-auto text-xs whitespace-nowrap text-ink-700 sm:text-sm"
          >{{ importCode }}</code
        >
        <button
          type="button"
          class="mr-1 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-white hover:text-ink-900"
          :aria-label="copied ? t('common.copied') : t('common.copy')"
          @click="copyImport"
        >
          <Check v-if="copied" class="size-4 text-primary-600" aria-hidden="true" />
          <Copy v-else class="size-4" aria-hidden="true" />
        </button>
      </div>
    </header>
    <slot />
  </article>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Copy } from '@/lib/reflection.visual.web/icons'
import { copyText } from '@/utils/clipboard'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ title: string; description: string; importName: string }>()

// Emits
// Constants
// Stores
const { t } = useI18n()

// Refs
const copied = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
const importCode = computed(
  () => `import { ${props.importName} } from '@/lib/reflection.visual.web'`,
)

// Methods
async function copyImport() {
  await copyText(importCode.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
