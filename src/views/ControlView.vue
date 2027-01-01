<template>
  <ComponentPage
    :title="componentTitle(item, zh)"
    :description="zh ? doc.zh : doc.en"
    :import-name="key === 'tab-panels' ? 'RvTabs, RvTabPanels, RvTabPanel' : 'Rv' + item.name"
  >
    <DocsSections>
      <template #examples>
        <DemoBlock :title="zh ? '基本用法' : 'Basic usage'" :code="code"
          ><div class="flex justify-center"><ControlPreview :control="item.key" /></div
        ></DemoBlock>
      </template>
      <template #api>
        <div class="space-y-6">
          <template v-for="section in sections" :key="section.label">
            <section v-if="section.rows.length">
              <h3 v-if="section.label" class="mb-3 text-lg font-bold">{{ section.label }}</h3>
              <ApiDataTable :rows="section.rows" />
            </section>
          </template>
        </div>
      </template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { components, componentTitle } from '@/catalog'
import { docs } from '@/components/control-docs'
import ComponentPage from '@/components/ComponentPage.vue'
import DocsSections from '@/components/DocsSections.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import ApiDataTable from '@/components/ApiDataTable.vue'
import ControlPreview from '@/components/ControlPreview.vue'

import { example } from '@/examples'
// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
const { locale, t } = useI18n()
const route = useRoute()
const key = route.meta.control as keyof typeof docs
const item = components.find((c) => c.key === key)!
const doc = docs[key]
// Refs
const state =
  key === 'tree'
    ? "const selected = ref('button')\nconst expanded = ref(['ui'])"
    : doc.initial
      ? 'const value = ref(' + doc.initial + ')'
      : ''

const code =
  example(item.name, 'basic')?.source ??
  `<template>
  ${doc.html}
</template>
<script setup lang="ts">
${state ? "import { ref } from 'vue'\n" : ''}import { Rv${item.name} } from '@/lib/reflection.visual.web'
${state}
<${'/'}script>`

// Functions
//==============================================================================
// Helpers
function kind(name: string) {
  return name.startsWith('@') ? 1 : name.startsWith('#') ? 2 : name.endsWith(')') ? 3 : 0
}

// Computed
const zh = computed(() => locale.value === 'zh')
const sections = computed(() =>
  ['', t('common.events'), t('common.slots'), zh.value ? '方法' : 'Methods'].map((label, i) => ({
    label,
    rows: doc.rows
      .filter(([name]) => kind(name) === i)
      .map(([name, type, d, cn, en]) => ({
        name,
        type,
        default: d,
        description: zh.value ? cn : en,
      })),
  })),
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
