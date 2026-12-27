<template>
  <ComponentPage title="Button" :description="copy.description" import-name="RvButton">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.variants" :description="copy.variantsDesc" :code="variantCode">
          <div class="flex flex-wrap items-center gap-3">
            <RvButton @click="lastAction = 'Primary'">{{
              locale === 'zh' ? '主要按钮' : 'Primary'
            }}</RvButton>
            <RvButton variant="secondary" @click="lastAction = 'Secondary'">{{
              locale === 'zh' ? '次要按钮' : 'Secondary'
            }}</RvButton>
            <RvButton variant="outline" @click="lastAction = 'Outline'">
              <template #leading><Plus class="size-4" aria-hidden="true" /></template>
              {{ locale === 'zh' ? '新建项目' : 'New project' }}
            </RvButton>
            <RvButton variant="ghost" @click="lastAction = 'Ghost'"
              >{{ locale === 'zh' ? '了解更多' : 'Learn more'
              }}<template #trailing><ArrowRight class="size-4" aria-hidden="true" /></template
            ></RvButton>
            <RvButton variant="danger" @click="lastAction = 'Danger'">
              <template #leading><Trash2 class="size-4" aria-hidden="true" /></template>
              {{ locale === 'zh' ? '删除' : 'Delete' }}
            </RvButton>
          </div>
          <p class="mt-5 text-xs text-ink-500" aria-live="polite">
            {{ copy.clicked }}:
            <span class="font-semibold text-ink-700">{{ lastAction || copy.none }}</span>
          </p>
        </DemoBlock>

        <DemoBlock :title="copy.sizes" :description="copy.sizesDesc" :code="sizeCode">
          <div class="flex flex-wrap items-center gap-3">
            <RvButton size="sm" variant="outline" @click="lastAction = 'Small'">Small</RvButton>
            <RvButton size="md" variant="outline" @click="lastAction = 'Medium'">Medium</RvButton>
            <RvButton size="lg" variant="outline" @click="lastAction = 'Large'">Large</RvButton>
            <RvButton loading>{{ copy.loading }}</RvButton>
            <RvButton disabled>{{ copy.disabled }}</RvButton>
          </div>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="rows" component="button" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, Plus, Trash2 } from '@/lib/reflection.visual.web/icons'
import { RvButton } from '@/lib/reflection.visual.web'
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
const variantCode = `<RvButton variant="primary">Primary</RvButton>
<RvButton variant="secondary">Secondary</RvButton>
<RvButton variant="outline">Outline</RvButton>
<RvButton variant="ghost">Ghost</RvButton>
<RvButton variant="danger">Danger</RvButton>`
const sizeCode = `<RvButton size="sm">Small</RvButton>
<RvButton size="md">Medium</RvButton>
<RvButton size="lg">Large</RvButton>
<RvButton loading>Saving</RvButton>
<RvButton disabled>Disabled</RvButton>`

// Stores
const { locale } = useI18n()

// Refs
const lastAction = ref('')

// Functions
//==============================================================================
// Helpers
// Computed
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description:
          '按钮用于触发即时操作。通过层级、尺寸和状态，让用户快速识别主要动作，同时保持界面秩序。',
        variants: '按钮变体',
        variantsDesc:
          'variant 设置按钮的视觉层级，包括背景、边框、阴影和交互状态。color 用主题语义色覆盖背景和文字，保留变体的边框和阴影。例如，给 outline 或 ghost 设置 color 也会填充背景。',
        sizes: '尺寸与状态',
        sizesDesc: '三种尺寸适配不同密度的界面；加载和禁用状态会阻止重复提交。',
        clicked: '最近操作',
        none: '尚未点击',
        loading: '保存中',
        disabled: '不可用',
      }
    : {
        description:
          'Buttons trigger immediate actions. Clear hierarchy, sizing, and states help people identify the primary action without disrupting the interface.',
        variants: 'Button variants',
        variantsDesc:
          'variant sets the background, border, shadow and interaction states. color overrides the background and text with a theme tone, preserving the border and shadow. Even outline and ghost get a filled background when color is set.',
        sizes: 'Sizes and states',
        sizesDesc:
          'Three sizes fit different densities. Loading and disabled states prevent repeated submission.',
        clicked: 'Last action',
        none: 'No clicks yet',
        loading: 'Saving',
        disabled: 'Unavailable',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'variant',
          type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'",
          default: "'primary'",
          description: '控制按钮的视觉层级与语义。',
        },
        {
          name: 'size',
          type: "'sm' | 'md' | 'lg'",
          default: "'md'",
          description: '设置高度、内边距与文字尺寸。',
        },
        {
          name: 'type',
          type: "'button' | 'submit' | 'reset'",
          default: "'button'",
          description: '原生按钮类型。',
        },
        {
          name: 'loading',
          type: 'boolean',
          default: 'false',
          description: '显示加载图标并禁用交互。',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: '禁用按钮并降低不透明度。',
        },
        { name: 'block', type: 'boolean', default: 'false', description: '让按钮占满父容器宽度。' },
      ]
    : [
        {
          name: 'variant',
          type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'",
          default: "'primary'",
          description: 'Controls visual hierarchy and semantic emphasis.',
        },
        {
          name: 'size',
          type: "'sm' | 'md' | 'lg'",
          default: "'md'",
          description: 'Sets height, padding, and font size.',
        },
        {
          name: 'type',
          type: "'button' | 'submit' | 'reset'",
          default: "'button'",
          description: 'The native button type.',
        },
        {
          name: 'loading',
          type: 'boolean',
          default: 'false',
          description: 'Shows a spinner and disables interaction.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables the button and reduces opacity.',
        },
        {
          name: 'block',
          type: 'boolean',
          default: 'false',
          description: 'Expands the button to the full container width.',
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
