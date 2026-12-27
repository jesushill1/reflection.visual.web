<template>
  <section class="min-w-0 rounded-xl border border-ink-200 bg-white shadow-sm">
    <div
      class="flex flex-wrap items-start justify-between gap-3 border-b border-ink-200 px-5 py-4 sm:px-6"
    >
      <div>
        <h3 class="text-base font-bold text-ink-900">{{ title }}</h3>
        <p v-if="description" class="mt-1 max-w-2xl text-sm leading-6 text-ink-500">
          {{ description }}
        </p>
      </div>
      <button
        type="button"
        class="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
        :aria-expanded="showCode"
        @click="showCode = !showCode"
      >
        <Code2 class="size-4" aria-hidden="true" />
        {{ showCode ? t('common.hideCode') : t('common.showCode') }}
        <ChevronDown
          class="size-3.5 transition-transform duration-150"
          :class="showCode ? 'rotate-180' : ''"
          aria-hidden="true"
        />
      </button>
    </div>
    <div class="rounded-b-xl bg-ink-50/60 px-5 py-7 sm:px-6 sm:py-8">
      <slot />
    </div>
    <div v-if="showCode" class="relative border-t border-ink-200 bg-ink-900">
      <button
        type="button"
        class="absolute top-3 right-3 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md bg-ink-800 px-2.5 text-xs font-medium text-ink-200 transition-colors hover:bg-ink-700"
        @click="copyCode"
      >
        <Check v-if="copied" class="size-3.5" aria-hidden="true" />
        <Copy v-else class="size-3.5" aria-hidden="true" />
        {{ copied ? t('common.copied') : t('common.copy') }}
      </button>
      <pre
        class="font-mono overflow-x-auto p-5 pr-24 text-[13px] leading-6 text-ink-100"
      ><code>{{ code }}</code></pre>
    </div>
  </section>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, ChevronDown, Code2, Copy } from '@/lib/reflection.visual.web/icons'
import { copyText } from '@/utils/clipboard'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ title: string; description?: string; code: string }>()

// Emits
// Constants
let copyTimer: ReturnType<typeof setTimeout> | undefined

// Stores
const { t } = useI18n()

// Refs
const showCode = ref(false)
const copied = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
async function copyCode() {
  await copyText(props.code)
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 1600)
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
