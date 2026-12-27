<template>
  <div class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-7">
    <ApiDataTable :rows="[...rows, ...additional]" />
    <section v-if="methods.length">
      <h3 class="mb-3 text-lg font-bold text-ink-900">
        {{ locale === 'zh' ? '方法' : 'Methods' }}
      </h3>
      <ApiDataTable :rows="methods" />
    </section>
    <template v-if="supplemental">
      <p class="text-xs text-ink-500">
        CSS class ·
        <code class="font-mono font-semibold text-primary-700">{{ supplemental.cssClass }}</code>
      </p>
      <section>
        <h3 class="mb-3 text-lg font-bold text-ink-900">{{ t('common.events') }}</h3>
        <ApiDataTable :rows="supplemental.events" />
      </section>
      <section>
        <h3 class="mb-3 text-lg font-bold text-ink-900">{{ t('common.slots') }}</h3>
        <ApiDataTable :rows="supplemental.slots" />
      </section>
    </template>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ApiDataTable from './ApiDataTable.vue'
import { getSupplementalApi, type ApiRow, type ComponentApiKey } from './api-content'

// Definitions
//==============================================================================
// Props
const props = defineProps<{ rows: ApiRow[]; component?: ComponentApiKey }>()

// Emits
// Constants
// Stores
const { t, locale } = useI18n()

// Refs

// Functions
//==============================================================================
// Helpers
// Computed
const additional = computed<ApiRow[]>(() => {
  const zh = locale.value === 'zh'
  if (!props.component) return []
  const dense = {
    name: 'dense',
    type: 'boolean',
    default: 'false',
    description: zh ? '缩小控件高度与内边距。' : 'Reduce height and padding.',
  }
  if (props.component === 'tabs') return [dense]
  const aliases: ApiRow[] = [
    dense,
    {
      name: 'disable',
      type: 'boolean',
      default: 'false',
      description: zh ? '禁用交互，与 disabled 等效。' : 'Alias of disabled.',
    },
  ]
  if (props.component === 'button')
    aliases.push(
      ...['icon', 'iconRight', 'avatar', 'color'].map((name, i) => ({
        name,
        type: name === 'color' ? 'RvTone' : 'string',
        description: (zh
          ? [
              '前置图标名',
              '后置图标名',
              '头像 URL，优先于前置图标',
              '覆盖背景与文字，可选 primary、secondary、positive、negative、warning、info',
            ]
          : [
              'Leading icon',
              'Trailing icon',
              'Avatar URL before label',
              'Overrides background and text using primary, secondary, positive, negative, warning or info',
            ])[i]!,
      })),
    )
  if (props.component !== 'button' && props.component !== 'input') return aliases
  return [
    ...aliases,
    props.component === 'button'
      ? {
          name: 'label',
          type: 'string',
          description: zh ? '无默认插槽时的文字。' : 'Fallback text for the default slot.',
        }
      : {
          name: 'readonly',
          type: 'boolean',
          default: 'false',
          description: zh ? '允许选择和复制，禁止修改。' : 'Allow selection and copying only.',
        },
  ]
})
const methods = computed<ApiRow[]>(() => {
  const zh = locale.value === 'zh'
  if (props.component === 'checkbox' || props.component === 'switch')
    return [
      { name: 'toggle()', type: 'void', description: zh ? '切换选中状态。' : 'Toggle the value.' },
    ]
  if (props.component === 'radio')
    return [{ name: 'set()', type: 'void', description: zh ? '选中此项。' : 'Select this option.' }]
  const focus = {
    name: 'focus()',
    type: 'void',
    description: zh ? '获取焦点。' : 'Focus the control.',
  }
  if (props.component === 'button')
    return [
      focus,
      { name: 'click()', type: 'void', description: zh ? '触发点击。' : 'Trigger a click.' },
    ]
  if (props.component === 'input')
    return [
      focus,
      { name: 'blur()', type: 'void', description: zh ? '移除焦点。' : 'Remove focus.' },
      { name: 'select()', type: 'void', description: zh ? '选择全部文本。' : 'Select the text.' },
    ]
  return []
})
const supplemental = computed(() =>
  props.component ? getSupplementalApi(props.component, locale.value) : null,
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
