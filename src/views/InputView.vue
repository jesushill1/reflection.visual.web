<template>
  <ComponentPage title="Input" :description="copy.description" import-name="RvInput">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.basic" :description="copy.basicDesc" :code="basicCode">
          <div class="max-w-md">
            <RvInput
              v-model="name"
              :label="copy.label"
              :hint="copy.hint"
              :placeholder="copy.placeholder"
              :clear-label="locale === 'zh' ? '清空输入' : 'Clear input'"
              clearable
            />
          </div>
        </DemoBlock>
        <DemoBlock
          :title="copy.validation"
          :description="copy.validationDesc"
          :code="validationCode"
        >
          <div class="grid gap-6 md:grid-cols-2">
            <RvInput
              v-model="email"
              type="email"
              :label="copy.email"
              :error="emailError"
              placeholder="name@example.com"
            />
            <div>
              <RvInput
                v-model="query"
                :label="copy.search"
                :placeholder="copy.searchPlaceholder"
                clearable
              >
                <template #prefix><Search class="size-4" aria-hidden="true" /></template>
              </RvInput>
              <p class="mt-2 text-xs text-ink-500" aria-live="polite">
                {{ copy.result }}:
                <span class="font-semibold text-ink-700">{{ query || copy.empty }}</span>
              </p>
            </div>
          </div>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="rows" component="input" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Search } from '@/lib/reflection.visual.web/icons'
import { RvInput } from '@/lib/reflection.visual.web'
import ComponentPage from '@/components/ComponentPage.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import DocsSections from '@/components/DocsSections.vue'
import ApiTable from '@/components/ApiTable.vue'
import type { ApiRow } from '@/components/api-content'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const basicCode = `<script setup lang="ts">
import { ref } from 'vue'
const name = ref('Reflection')
<${'/'}script>

<RvInput
  v-model="name"
  label="Project name"
  hint="2–24 characters"
  clearable
/>`
const validationCode = `<RvInput
  v-model="email"
  type="email"
  label="Contact email"
  :error="emailError"
/>
<RvInput v-model="query" placeholder="Search components">
  <template #prefix><Search class="size-4" /></template>
</RvInput>`

// Stores
const { locale } = useI18n()

// Refs
const name = ref('Reflection')
const email = ref('hello@reflection')
const query = ref('')

// Functions
//==============================================================================
// Helpers
// Computed
const emailError = computed(() =>
  email.value && !/^\S+@\S+\.\S+$/.test(email.value)
    ? locale.value === 'zh'
      ? '请输入有效的邮箱地址，例如 name@example.com。'
      : 'Enter a valid email, such as name@example.com.'
    : '',
)
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description:
          '输入框用于收集和编辑单行文本。标签、帮助信息和即时的校验反馈共同降低填写成本。',
        basic: '基础输入',
        basicDesc: '使用 v-model 同步值；开启 clearable 后，可一键清空并保持输入焦点。',
        label: '项目名称',
        hint: '2–24 个字符，便于团队成员识别。',
        placeholder: '输入项目名称',
        validation: '校验与搜索',
        validationDesc: '通过 error 表达校验状态，使用 prefix 插槽添加上下文图标。',
        email: '联系邮箱',
        search: '搜索组件',
        searchPlaceholder: '输入关键词',
        result: '当前搜索',
        empty: '无',
      }
    : {
        description:
          'Inputs collect and edit single-line text. Labels, hints, and immediate validation feedback reduce the effort of completion.',
        basic: 'Basic input',
        basicDesc:
          'Synchronize values with v-model. Enable clearable to reset the value while keeping focus.',
        label: 'Project name',
        hint: 'Use 2–24 characters that your team can recognize.',
        placeholder: 'Enter a project name',
        validation: 'Validation and search',
        validationDesc: 'Use error for validation and the prefix slot for contextual icons.',
        email: 'Contact email',
        search: 'Search components',
        searchPlaceholder: 'Enter a keyword',
        result: 'Current search',
        empty: 'None',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'modelValue',
          type: 'string',
          default: "''",
          description: '输入值，支持 v-model。',
        },
        { name: 'label', type: 'string', default: '—', description: '关联原生输入框的可见标签。' },
        {
          name: 'hint',
          type: 'string',
          default: '—',
          description: '显示帮助信息并关联 aria-describedby。',
        },
        {
          name: 'error',
          type: 'string',
          default: '—',
          description: '显示错误状态，优先于帮助信息。',
        },
        {
          name: 'type',
          type: 'string',
          default: "'text'",
          description: '原生输入类型，如 email 或 password。',
        },
        {
          name: 'clearable',
          type: 'boolean',
          default: 'false',
          description: '有值时显示清空按钮。',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: '禁用输入与清空操作。',
        },
        {
          name: 'size',
          type: "'sm' | 'md' | 'lg'",
          default: "'md'",
          description: '设置输入框密度。',
        },
      ]
    : [
        {
          name: 'modelValue',
          type: 'string',
          default: "''",
          description: 'The input value with v-model support.',
        },
        {
          name: 'label',
          type: 'string',
          default: '—',
          description: 'A visible label linked to the native input.',
        },
        {
          name: 'hint',
          type: 'string',
          default: '—',
          description: 'Helper text linked with aria-describedby.',
        },
        {
          name: 'error',
          type: 'string',
          default: '—',
          description: 'Error text and styling, taking precedence over hint.',
        },
        {
          name: 'type',
          type: 'string',
          default: "'text'",
          description: 'A native input type such as email or password.',
        },
        {
          name: 'clearable',
          type: 'boolean',
          default: 'false',
          description: 'Shows a clear button when a value exists.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables input and clearing.',
        },
        {
          name: 'size',
          type: "'sm' | 'md' | 'lg'",
          default: "'md'",
          description: 'Sets the field density.',
        },
      ],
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
