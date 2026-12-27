<template>
  <div class="min-w-0 overflow-hidden rounded-xl border border-ink-200 bg-white">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-sm">
        <thead class="bg-ink-100 text-xs font-bold text-ink-600">
          <tr>
            <th class="px-4 py-3 sm:px-5">{{ t('common.name') }}</th>
            <th class="px-4 py-3 sm:px-5">{{ t('common.type') }}</th>
            <th class="px-4 py-3 sm:px-5">{{ t('common.default') }}</th>
            <th class="px-4 py-3 sm:px-5">{{ t('common.description') }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-ink-200">
          <tr v-for="row in rows" :key="row.name" class="align-top">
            <td class="px-4 py-4 font-semibold whitespace-nowrap text-primary-700 sm:px-5">
              <code class="font-mono text-[13px]">{{ row.name }}</code>
            </td>
            <td class="px-4 py-4 text-ink-600 sm:px-5">
              <code class="font-mono text-xs break-words">{{ row.type }}</code>
            </td>
            <td class="px-4 py-4 whitespace-nowrap text-ink-500 sm:px-5">
              <code class="font-mono text-xs">{{ row.default || '—' }}</code>
            </td>
            <td class="min-w-44 px-4 py-4 leading-6 text-ink-600 sm:px-5">{{ row.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { useI18n } from 'vue-i18n'
import type { ApiRow } from './api-content'

// Definitions
//==============================================================================
// Props
defineProps<{ rows: ApiRow[] }>()

// Emits
// Constants
// Stores
const { t } = useI18n()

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
