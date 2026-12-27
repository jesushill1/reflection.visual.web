<template>
  <GuidePage :title="copy.title" :description="copy.description" :category="copy.category">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.spacing" :description="copy.spacingDesc" :code="spacingCode">
          <p class="mb-4 text-xs font-bold text-ink-600">{{ copy.spacingExample }}</p>
          <div class="grid gap-3">
            <div
              v-for="item in [
                { n: 1, px: 4, w: 'w-1' },
                { n: 2, px: 8, w: 'w-2' },
                { n: 4, px: 16, w: 'w-4' },
                { n: 6, px: 24, w: 'w-6' },
                { n: 8, px: 32, w: 'w-8' },
              ]"
              :key="item.n"
              class="flex items-center gap-4 text-xs text-ink-600"
            >
              <code class="font-mono w-20">space-{{ item.n }}</code>
              <span class="h-3 rounded-sm bg-primary-500" :class="item.w" aria-hidden="true" />
              <span>{{ item.px }}px</span>
            </div>
          </div>
        </DemoBlock>

        <DemoBlock :title="copy.icons" :description="copy.iconsDesc" :code="iconCode">
          <div class="flex flex-wrap items-end gap-6 text-ink-700">
            <i class="rv-icon bi bi-check-circle size-4 text-base" aria-hidden="true" />
            <i class="rv-icon bi bi-check-circle size-5 text-xl" aria-hidden="true" />
            <i class="rv-icon bi bi-check-circle size-6 text-2xl" aria-hidden="true" />
            <i class="rv-icon bi bi-heart size-6 text-2xl text-primary-600" aria-hidden="true" />
            <i
              class="rv-icon bi bi-folder2-open size-6 text-2xl text-primary-600"
              aria-hidden="true"
            />
            <RvButton size="sm" @click="demoAction = copy.title">
              <template #leading><i class="rv-icon bi bi-plus-lg" aria-hidden="true" /></template>
              {{ locale === 'zh' ? '新建' : 'New' }}
            </RvButton>
          </div>
          <p class="mt-5 text-xs leading-6 text-ink-500">{{ copy.iconExample }}</p>
          <a
            href="https://icons.getbootstrap.com/"
            target="_blank"
            rel="noreferrer"
            class="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-bold text-primary-700 hover:underline"
          >
            Bootstrap Icons <i class="rv-icon bi bi-box-arrow-up-right" aria-hidden="true" />
          </a>
        </DemoBlock>

        <DemoBlock :title="copy.style" :description="copy.styleDesc" :code="styleCode">
          <div class="flex flex-wrap gap-3">
            <RvButton @click="demoAction = copy.title">{{
              locale === 'zh' ? '保存更改' : 'Save changes'
            }}</RvButton>
            <RvButton variant="outline" @click="demoAction = copy.title">{{
              locale === 'zh' ? '取消' : 'Cancel'
            }}</RvButton>
            <RvButton disabled>{{ locale === 'zh' ? '不可用' : 'Unavailable' }}</RvButton>
          </div>
          <p v-if="demoAction" class="mt-4 text-xs font-semibold text-primary-700" role="status">
            {{ locale === 'zh' ? '操作已触发' : 'Action triggered' }}
          </p>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="namingRows" /></template>
    </DocsSections>
  </GuidePage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import GuidePage from '@/components/GuidePage.vue'
import DocsSections from '@/components/DocsSections.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import ApiTable from '@/components/ApiTable.vue'
import type { ApiRow } from '@/components/api-content'
import { RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const spacingCode = `:root {
  --rv-space-1: 0.25rem; /* 4px */
  --rv-space-2: 0.5rem;  /* 8px */
  --rv-space-3: 0.75rem; /* 12px */
  --rv-space-4: 1rem;    /* 16px */
}

.rv-stack { display: grid; gap: var(--rv-space-4); }
.rv-section { margin-block-start: var(--rv-space-8); }`
const iconCode = `<!-- Import once: bootstrap-icons/font/bootstrap-icons.css -->
<i class="rv-icon bi bi-check-lg" aria-hidden="true"></i>

<button class="rv-btn rv-btn--primary" aria-label="Add project">
  <i class="rv-icon bi bi-plus-lg" aria-hidden="true"></i>
</button>`
const styleCode = `<RvButton variant="primary">Save changes</RvButton>
<RvButton variant="outline">Cancel</RvButton>

.rv-btn:focus-visible {
  outline: 2px solid var(--rv-focus);
  outline-offset: 3px;
}`

// Stores
const { locale } = useI18n()

// Refs
const demoAction = ref('')

// Functions
//==============================================================================
// Helpers
// Computed
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        title: '设计语言',
        category: 'Design language',
        description:
          'Reflection Visual 以清晰的层级、可预期的空间和一致的状态反馈为基础。风格上结合 Fluent 的精细边界与 Semantic UI 的直观语义。',
        spacing: '空间与边距',
        spacingDesc:
          '以 4px 为基础单位，优先使用 4、8、12、16、24、32px。组件内部使用 gap，布局之间使用 margin 或更大的 gap，避免任意数值。',
        spacingExample: '间距阶',
        icons: '图标系统',
        iconsDesc:
          '图标优先使用 Bootstrap Icons。沿用其统一的视觉网格、清晰隐喻和丰富场景覆盖；直接使用字体 CSS，无需单独下载 SVG。',
        iconExample:
          '16、20、24px 是常用尺寸。装饰图标使用 aria-hidden，图标按钮必须提供无障碍名称。',
        style: '组件风格',
        styleDesc:
          '边框负责界定，背景负责层级，阴影只用于浮层。hover、focus-visible、active 与 disabled 必须形成完整状态链。',
      }
    : {
        title: 'Design language',
        category: 'Design language',
        description:
          'Reflection Visual is built on clear hierarchy, predictable space, and consistent state feedback. It combines Fluent-like precision with Semantic UI-inspired clarity.',
        spacing: 'Space and margins',
        spacingDesc:
          'Use a 4px base unit and prefer 4, 8, 12, 16, 24, and 32px. Use gap inside components and margin or larger gaps between layout regions instead of arbitrary values.',
        spacingExample: 'Spacing scale',
        icons: 'Icon system',
        iconsDesc:
          'Bootstrap Icons is the default icon set. Its consistent visual grid, clear metaphors, and broad coverage are available directly through font CSS without downloading individual SVGs.',
        iconExample:
          '16, 20, and 24px are common sizes. Hide decorative icons from assistive technology and always name icon-only buttons.',
        style: 'Component character',
        styleDesc:
          'Borders define boundaries, backgrounds communicate hierarchy, and shadows are reserved for elevated surfaces. Hover, focus-visible, active, and disabled form a complete state chain.',
      },
)
const namingRows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'rv-btn',
          type: 'Block',
          default: 'RvButton',
          description: '组件根类；rv-btn--primary、rv-btn--sm 为变体。',
        },
        {
          name: 'rv-field',
          type: 'Block',
          default: 'RvInput',
          description: '输入控件；rv-field__control 为内部元素。',
        },
        {
          name: 'rv-radio / rv-checkbox',
          type: 'Block',
          default: '选择控件',
          description: 'is-checked、is-disabled 表达状态。',
        },
        {
          name: 'rv-switch',
          type: 'Block',
          default: 'RvSwitch',
          description: '使用 aria-checked 同步语义与视觉状态。',
        },
        {
          name: 'rv-tabs',
          type: 'Block',
          default: 'RvTabs',
          description: 'rv-tabs__list 为标签列表元素。',
        },
        {
          name: 'rv-icon',
          type: 'Utility',
          default: 'Bootstrap Icons',
          description: '与 bi bi-* 同时使用，统一对齐和尺寸。',
        },
      ]
    : [
        {
          name: 'rv-btn',
          type: 'Block',
          default: 'RvButton',
          description: 'Component root; rv-btn--primary and rv-btn--sm are modifiers.',
        },
        {
          name: 'rv-field',
          type: 'Block',
          default: 'RvInput',
          description: 'Input block; rv-field__control is an internal element.',
        },
        {
          name: 'rv-radio / rv-checkbox',
          type: 'Block',
          default: 'Choice controls',
          description: 'is-checked and is-disabled communicate state.',
        },
        {
          name: 'rv-switch',
          type: 'Block',
          default: 'RvSwitch',
          description: 'aria-checked keeps semantics and visuals in sync.',
        },
        {
          name: 'rv-tabs',
          type: 'Block',
          default: 'RvTabs',
          description: 'rv-tabs__list identifies the tab list element.',
        },
        {
          name: 'rv-icon',
          type: 'Utility',
          default: 'Bootstrap Icons',
          description: 'Combine with bi bi-* for consistent alignment and sizing.',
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
