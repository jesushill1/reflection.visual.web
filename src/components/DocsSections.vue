<template>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-8">
    <section id="examples" class="min-w-0 scroll-mt-24">
      <h2 class="mb-5 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
        {{ t('common.examples') }}
      </h2>
      <div class="grid grid-cols-[minmax(0,1fr)] gap-6">
        <slot name="examples" />
        <DemoBlock v-if="more" :title="title" :code="more.source"
          ><component :is="more.component"
        /></DemoBlock>
      </div>
    </section>
    <section id="api" class="scroll-mt-24 pt-4">
      <h2 class="mb-2 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
        {{ t('common.api') }}
      </h2>
      <p class="mb-5 text-sm text-ink-500">{{ t('common.props') }}</p>
      <slot name="api" />
    </section>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { useI18n } from 'vue-i18n'

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DemoBlock from './DemoBlock.vue'
import { example } from '@/examples'
import { demoTitles } from '@/examples/titles'
// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
const { t, locale } = useI18n()
const route = useRoute()

// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const name = computed(() => String(route.meta.title))
const more = computed(() => example(name.value, route.meta.styleKey ? 'guides' : 'variants'))
const title = computed(
  () =>
    demoTitles[name.value]?.[locale.value === 'zh' ? 0 : 1] ??
    (locale.value === 'zh' ? '样式与配置' : 'Styles and configuration'),
)
// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
