<template>
  <GuidePage
    :title="guide.title"
    :description="guide.description"
    :category="locale === 'zh' ? 'CSS 指南' : 'CSS guide'"
  >
    <DocsSections>
      <template #examples>
        <DemoBlock
          :title="guide.exampleTitle"
          :description="guide.exampleDescription"
          :code="guide.code"
        >
          <ColorPalette v-if="key === 'color'" :zh="locale === 'zh'" />
          <SemanticTheme v-else-if="key === 'theme'" :zh="locale === 'zh'" />
          <div v-else-if="key === 'typography'" class="grid gap-4">
            <h3 class="text-3xl font-extrabold tracking-tight text-ink-900">Reflection Visual</h3>
            <p class="max-w-2xl text-base leading-7 text-ink-600">
              {{
                locale === 'zh'
                  ? '清晰的字体阶、舒适的行高和受控的文本宽度，让文档在不同语言中同样易读。'
                  : 'A clear type scale, comfortable leading, and controlled measure make documentation readable across languages.'
              }}
            </p>
            <code class="font-mono text-sm text-primary-700">rv-btn rv-btn--primary</code>
          </div>

          <div v-else-if="key === 'spacing'" class="flex flex-wrap items-center gap-3">
            <span
              v-for="size in ['p-2', 'p-4', 'p-6']"
              :key="size"
              class="inline-flex items-center justify-center rounded-lg border border-primary-200 bg-primary-100 text-xs font-bold text-primary-700"
              :class="size"
              >{{ size }}</span
            >
            <span class="ml-4 text-xs text-ink-500">gap-3 · ml-4</span>
          </div>

          <div v-else-if="key === 'shadows'" class="grid gap-5 sm:grid-cols-3">
            <div
              v-for="shadow in ['shadow-sm', 'shadow-lg', 'shadow-soft']"
              :key="shadow"
              class="rounded-xl border border-ink-200 bg-white p-6 text-center text-xs font-semibold text-ink-600"
              :class="shadow"
            >
              {{ shadow }}
            </div>
          </div>

          <div
            v-else-if="key === 'breakpoints'"
            class="rounded-xl border border-primary-200 bg-primary-50 p-6"
          >
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p class="text-xs font-semibold text-ink-500">Breakpoint</p>
                <p class="mt-1 text-3xl font-extrabold text-primary-700">{{ breakpoint }}</p>
              </div>
              <code class="font-mono text-sm text-ink-600">{{ viewportWidth }}px</code>
            </div>
            <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <span
                v-for="item in [
                  'base',
                  'sm ≥ 640',
                  'md ≥ 768',
                  'lg ≥ 1024',
                  'xl ≥ 1280',
                  '2xl ≥ 1536',
                ]"
                :key="item"
                class="rounded-md bg-white px-3 py-2 text-center text-xs font-semibold text-ink-600"
                >{{ item }}</span
              >
            </div>
          </div>

          <div v-else-if="key === 'visibility'" class="grid gap-4">
            <RvSwitch
              v-model="showContent"
              :label="locale === 'zh' ? '显示内容' : 'Show content'"
            />
            <div class="rounded-lg border border-dashed border-ink-300 p-5">
              <p
                :class="showContent ? 'visible' : 'invisible'"
                class="text-sm font-semibold text-ink-800"
              >
                {{
                  locale === 'zh'
                    ? '这段文字隐藏后仍保留空间。'
                    : 'This text preserves its space when hidden.'
                }}
              </p>
            </div>
          </div>

          <div
            v-else-if="key === 'positioning'"
            class="relative rounded-xl border border-ink-300 bg-white p-6 pt-8"
          >
            <span
              class="absolute top-3 right-3 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-bold text-primary-700"
              >New</span
            >
            <p class="text-sm font-semibold text-ink-800">relative → absolute</p>
            <p class="mt-1 text-xs text-ink-500">top-3 · right-3</p>
          </div>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="guide.rows" /></template>
    </DocsSections>
  </GuidePage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import GuidePage from '@/components/GuidePage.vue'
import DocsSections from '@/components/DocsSections.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import ApiTable from '@/components/ApiTable.vue'
import type { ApiRow } from '@/components/api-content'
import ColorPalette from '@/components/ColorPalette.vue'
import SemanticTheme from '@/components/SemanticTheme.vue'
import { tones, defaults } from '@/lib/reflection.visual.web/theme'
import { RvSwitch } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
type StyleKey =
  | 'color'
  | 'theme'
  | 'typography'
  | 'spacing'
  | 'shadows'
  | 'breakpoints'
  | 'visibility'
  | 'positioning'
interface GuideContent {
  title: string
  description: string
  exampleTitle: string
  exampleDescription: string
  code: string
  rows: ApiRow[]
}
const content: Record<'zh' | 'en', Record<StyleKey, GuideContent>> = {
  zh: {
    color: {
      title: 'Color 色彩',
      description: '浏览 Tailwind CSS 默认色阶。点击任意色块，复制颜色值或背景工具类。',
      exampleTitle: '调色板',
      exampleDescription: '从 50 到 950 逐级加深。HEX 为 sRGB 近似值，CSS 保留原始色值。',
      code: '<span class="bg-sky-100 text-sky-800 border border-sky-300">Sky</span>',
      rows: [
        { name: 'bg-sky-100', type: 'background-color', description: '背景色' },
        { name: 'text-sky-800', type: 'color', description: '文字色' },
        { name: 'border-sky-300', type: 'border-color', description: '边框色' },
        { name: 'ring-sky-500/50', type: 'box-shadow', description: '半透明轮廓环' },
      ],
    },
    theme: {
      title: 'Theme 主题',
      description: 'Primary 是全局主色，与设置同步。每个语义角色在浅色与深色背景下都可单独配置。',
      exampleTitle: '语义色',
      exampleDescription: '同一颜色可用于按钮、徽标和提示条。修改会自动保存。',
      code: `<div :style="themeVars(defaults.dark)" class="bg-ink-900 p-4">
  <RvButton color="primary" label="Save" />
  <RvBadge color="info">Draft</RvBadge>
  <RvBanner color="positive">Saved</RvBanner>
</div>
<!-- import { themeVars, defaults } from '@/lib/reflection.visual.web' -->`,
      rows: tones.map((name, i) => ({
        name: '--color-' + name,
        type: 'Light / Dark',
        default: defaults.light[name] + ' / ' + defaults.dark[name],
        description: [
          '主操作和选中状态',
          '次要操作',
          '成功与完成',
          '错误与破坏性操作',
          '风险与注意事项',
          '一般信息',
        ][i]!,
      })),
    },
    typography: {
      title: 'Typography 排版',
      description:
        '默认使用系统原生无衬线字体，Windows 上的英文优先使用 Segoe UI。可在设置中切换字体。根字号默认为 16px，此时 text-sm 为 14px。',
      exampleTitle: '字体阶与行高',
      exampleDescription:
        '使用 Tailwind 的 text-*、font-*、leading-* 与 tracking-* 组合，不为每个页面新建字体类。',
      code: `<h1 class="text-4xl font-extrabold leading-tight tracking-tight">Page title</h1>\n<p class="text-base leading-7 text-ink-600">Body copy with a comfortable measure.</p>\n<code class="font-mono text-sm">rv-btn--primary</code>`,
      rows: [
        {
          name: 'text-sm / base / lg',
          type: 'font-size',
          default: '14 / 16 / 18px',
          description: '辅助文字、正文和引导文字。',
        },
        {
          name: 'font-medium / bold',
          type: 'font-weight',
          default: '500 / 700',
          description: '用字重而不是过多颜色建立层级。',
        },
        {
          name: 'leading-6 / 7',
          type: 'line-height',
          default: '1.5–1.75',
          description: '为正文保留充足行距。',
        },
        {
          name: 'font-mono',
          type: 'font-family',
          default: 'Mono',
          description: '代码、token 与快捷键。',
        },
      ],
    },
    spacing: {
      title: 'Spacing 空间',
      description:
        '统一空间节奏比局部对齐更重要。Tailwind 的间距阶基于 0.25rem，可直接映射设计中的 4px 基准。',
      exampleTitle: 'Padding、margin 与 gap',
      exampleDescription:
        'Flex／Grid 子项优先使用 gap；padding 负责容器内部，margin 用于独立区域之间的外部距离。',
      code: `<section class="p-6 mt-8">\n  <div class="flex items-center gap-3">\n    <button class="px-4 py-2">Save</button>\n    <button class="px-4 py-2">Cancel</button>\n  </div>\n</section>`,
      rows: [
        {
          name: 'p-4 / px-4 / py-2',
          type: 'padding',
          default: '16 / 8px',
          description: '控制容器与控件内部空间。',
        },
        {
          name: 'mt-8 / my-6',
          type: 'margin',
          default: '32 / 24px',
          description: '分隔独立内容区域。',
        },
        {
          name: 'gap-3 / gap-6',
          type: 'gap',
          default: '12 / 24px',
          description: '保持 Flex 与 Grid 子项间距一致。',
        },
        {
          name: 'space-y-4',
          type: 'margin',
          default: '16px',
          description: '简单文档流的垂直间隔；复杂布局优先 grid gap。',
        },
      ],
    },
    shadows: {
      title: 'Shadows 阴影',
      description:
        '阴影表达高度和浮层关系。默认控件尽量使用边框，只有悬浮菜单、对话框和关键预览需要明显阴影。',
      exampleTitle: '三级高度',
      exampleDescription:
        'shadow-sm 用于可操作控件，shadow-lg 用于浮层，shadow-soft 是本站为大型预览定义的柔和投影。',
      code: `<button class="shadow-sm">Action</button>\n<div class="shadow-lg rounded-xl">Popover</div>\n\n@theme {\n  --shadow-soft: 0 20px 60px -24px oklch(0.24 0.02 240 / 0.22);\n}`,
      rows: [
        {
          name: 'shadow-sm',
          type: 'box-shadow',
          default: 'Level 1',
          description: '按钮与轻微抬升的表面。',
        },
        {
          name: 'shadow-lg',
          type: 'box-shadow',
          default: 'Level 2',
          description: '下拉菜单、弹窗与浮层。',
        },
        {
          name: 'shadow-soft',
          type: 'box-shadow',
          default: 'Custom',
          description: '大型预览的低对比柔和阴影。',
        },
        {
          name: 'shadow-none',
          type: 'box-shadow',
          default: 'none',
          description: '移除阴影，回到平面边界。',
        },
      ],
    },
    breakpoints: {
      title: 'Breakpoints 断点',
      description:
        '采用移动优先：无前缀工具类对应最小屏幕，sm、md、lg、xl 在达到最小宽度时逐层增强布局。',
      exampleTitle: '当前视口',
      exampleDescription:
        '调整浏览器宽度可实时查看当前断点。布局应从单列开始，在内容需要时增加列数。',
      code: `<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">\n  <aside class="hidden lg:block">Navigation</aside>\n  <main class="min-w-0">Content</main>\n</div>`,
      rows: [
        { name: 'sm:', type: 'min-width', default: '640px', description: '大屏手机与小尺寸平板。' },
        { name: 'md:', type: 'min-width', default: '768px', description: '平板与双列内容。' },
        { name: 'lg:', type: 'min-width', default: '1024px', description: '桌面导航与持久侧栏。' },
        {
          name: 'xl:',
          type: 'min-width',
          default: '1280px',
          description: '宽屏辅助栏与三列布局。',
        },
      ],
    },
    visibility: {
      title: 'Visibility 可见性',
      description:
        '可见性需要同时考虑布局与无障碍。hidden 会移除布局与无障碍树，invisible 保留空间，sr-only 则只向读屏软件提供内容。',
      exampleTitle: '保留空间的隐藏',
      exampleDescription:
        '切换开关观察 invisible：元素不可见，但占位仍保留。条件渲染请使用 Vue 的 v-if。',
      code: `<div :class="visible ? 'visible' : 'invisible'">Reserved space</div>\n<span class="sr-only">Accessible description</span>\n<aside class="hidden lg:block">Desktop navigation</aside>`,
      rows: [
        {
          name: 'hidden / block',
          type: 'display',
          default: 'none / block',
          description: '移除或恢复布局及无障碍可见性。',
        },
        {
          name: 'visible / invisible',
          type: 'visibility',
          default: '保留布局',
          description: '切换视觉可见性，保留元素占位。',
        },
        {
          name: 'sr-only',
          type: 'clip / position',
          default: 'Screen readers',
          description: '视觉隐藏但保留无障碍名称或说明。',
        },
        {
          name: 'opacity-0',
          type: 'opacity',
          default: '0',
          description: '仅透明，元素仍占位且可能响应交互，谨慎使用。',
        },
      ],
    },
    positioning: {
      title: 'Positioning 定位',
      description:
        '优先使用文档流、Flex 和 Grid。只有角标、浮层与吸顶导航需要定位，并使用明确的语义层级。',
      exampleTitle: '相对容器与绝对角标',
      exampleDescription:
        '父级使用 relative 建立包含块，角标使用 absolute；不要通过任意 top／left 数值修补普通布局。',
      code: `<div class="relative rounded-xl border p-6">\n  <span class="absolute top-3 right-3">New</span>\n  Content\n</div>\n\n<header class="sticky top-0 z-40">Navigation</header>`,
      rows: [
        {
          name: 'relative',
          type: 'position',
          default: 'relative',
          description: '保留文档流并建立定位包含块。',
        },
        {
          name: 'absolute',
          type: 'position',
          default: 'absolute',
          description: '用于相对容器放置角标和装饰。',
        },
        {
          name: 'sticky top-0',
          type: 'position',
          default: 'sticky',
          description: '让导航在滚动时保持可见。',
        },
        {
          name: 'z-40 / z-50',
          type: 'z-index',
          default: 'Semantic layers',
          description: '固定头部为 40，移动抽屉为 50，避免任意大数。',
        },
      ],
    },
  },
  en: {
    color: {
      title: 'Color',
      description:
        'Browse Tailwind’s default scales. Select a swatch to copy a value or background utility.',
      exampleTitle: 'Palette',
      exampleDescription:
        'Shades range from 50 to 950. HEX approximates sRGB. CSS keeps the original value.',
      code: '<span class="bg-sky-100 text-sky-800 border border-sky-300">Sky</span>',
      rows: [
        { name: 'bg-sky-100', type: 'background-color', description: 'Background' },
        { name: 'text-sky-800', type: 'color', description: 'Text' },
        { name: 'border-sky-300', type: 'border-color', description: 'Border' },
        { name: 'ring-sky-500/50', type: 'box-shadow', description: 'Translucent ring' },
      ],
    },
    theme: {
      title: 'Theme',
      description: 'Primary syncs with Settings. Each semantic color is configurable per mode.',
      exampleTitle: 'Semantic colors',
      exampleDescription:
        'Use the same tone for buttons, badges and banners. Changes are saved locally.',
      code: `<div :style="themeVars(defaults.dark)" class="bg-ink-900 p-4">
  <RvButton color="primary" label="Save" />
  <RvBadge color="info">Draft</RvBadge>
  <RvBanner color="positive">Saved</RvBanner>
</div>
<!-- import { themeVars, defaults } from '@/lib/reflection.visual.web' -->`,
      rows: tones.map((name, i) => ({
        name: '--color-' + name,
        type: 'Light / Dark',
        default: defaults.light[name] + ' / ' + defaults.dark[name],
        description: [
          'Primary actions',
          'Secondary actions',
          'Success',
          'Errors',
          'Warnings',
          'Information',
        ][i]!,
      })),
    },
    typography: {
      title: 'Typography',
      description:
        'The native font stack uses the system sans-serif font, with Segoe UI for English on Windows. You can change the font in Settings. At the default root size of 16px, text-sm renders at 14px.',
      exampleTitle: 'Type scale and leading',
      exampleDescription:
        'Combine Tailwind text-*, font-*, leading-*, and tracking-* utilities instead of creating page-specific font classes.',
      code: `<h1 class="text-4xl font-extrabold leading-tight tracking-tight">Page title</h1>\n<p class="text-base leading-7 text-ink-600">Body copy with a comfortable measure.</p>\n<code class="font-mono text-sm">rv-btn--primary</code>`,
      rows: [
        {
          name: 'text-sm / base / lg',
          type: 'font-size',
          default: '14 / 16 / 18px',
          description: 'Supporting text, body copy, and introductory text.',
        },
        {
          name: 'font-medium / bold',
          type: 'font-weight',
          default: '500 / 700',
          description: 'Build hierarchy with weight instead of excessive colors.',
        },
        {
          name: 'leading-6 / 7',
          type: 'line-height',
          default: '1.5–1.75',
          description: 'Comfortable leading for reading.',
        },
        {
          name: 'font-mono',
          type: 'font-family',
          default: 'Mono',
          description: 'Code, tokens, and keyboard shortcuts.',
        },
      ],
    },
    spacing: {
      title: 'Spacing',
      description:
        'A consistent spatial rhythm matters more than local alignment. Tailwind spacing is based on 0.25rem and maps directly to the 4px design base.',
      exampleTitle: 'Padding, margin, and gap',
      exampleDescription:
        'Prefer gap for Flex and Grid children, padding inside containers, and margin between independent regions.',
      code: `<section class="p-6 mt-8">\n  <div class="flex items-center gap-3">\n    <button class="px-4 py-2">Save</button>\n    <button class="px-4 py-2">Cancel</button>\n  </div>\n</section>`,
      rows: [
        {
          name: 'p-4 / px-4 / py-2',
          type: 'padding',
          default: '16 / 8px',
          description: 'Internal space for containers and controls.',
        },
        {
          name: 'mt-8 / my-6',
          type: 'margin',
          default: '32 / 24px',
          description: 'Separate independent content regions.',
        },
        {
          name: 'gap-3 / gap-6',
          type: 'gap',
          default: '12 / 24px',
          description: 'Consistent space between Flex and Grid children.',
        },
        {
          name: 'space-y-4',
          type: 'margin',
          default: '16px',
          description: 'Vertical flow spacing; prefer grid gap for complex layouts.',
        },
      ],
    },
    shadows: {
      title: 'Shadows',
      description:
        'Shadows communicate elevation and overlay relationships. Prefer borders for default controls and reserve obvious shadows for menus, dialogs, and key previews.',
      exampleTitle: 'Three levels of elevation',
      exampleDescription:
        'Use shadow-sm for actionable controls, shadow-lg for overlays, and the custom shadow-soft for large previews.',
      code: `<button class="shadow-sm">Action</button>\n<div class="shadow-lg rounded-xl">Popover</div>\n\n@theme {\n  --shadow-soft: 0 20px 60px -24px oklch(0.24 0.02 240 / 0.22);\n}`,
      rows: [
        {
          name: 'shadow-sm',
          type: 'box-shadow',
          default: 'Level 1',
          description: 'Buttons and slightly elevated surfaces.',
        },
        {
          name: 'shadow-lg',
          type: 'box-shadow',
          default: 'Level 2',
          description: 'Menus, dialogs, and overlays.',
        },
        {
          name: 'shadow-soft',
          type: 'box-shadow',
          default: 'Custom',
          description: 'Low-contrast shadow for large previews.',
        },
        {
          name: 'shadow-none',
          type: 'box-shadow',
          default: 'none',
          description: 'Remove elevation and return to flat boundaries.',
        },
      ],
    },
    breakpoints: {
      title: 'Breakpoints',
      description:
        'Reflection Visual is mobile-first. Unprefixed utilities target the smallest screens; sm, md, lg, and xl progressively enhance layout at minimum widths.',
      exampleTitle: 'Current viewport',
      exampleDescription:
        'Resize the browser to see the active breakpoint. Start with one column and add columns only when content benefits.',
      code: `<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">\n  <aside class="hidden lg:block">Navigation</aside>\n  <main class="min-w-0">Content</main>\n</div>`,
      rows: [
        {
          name: 'sm:',
          type: 'min-width',
          default: '640px',
          description: 'Large phones and small tablets.',
        },
        {
          name: 'md:',
          type: 'min-width',
          default: '768px',
          description: 'Tablets and two-column content.',
        },
        {
          name: 'lg:',
          type: 'min-width',
          default: '1024px',
          description: 'Desktop navigation and persistent sidebars.',
        },
        {
          name: 'xl:',
          type: 'min-width',
          default: '1280px',
          description: 'Wide auxiliary rails and three-column layouts.',
        },
      ],
    },
    visibility: {
      title: 'Visibility',
      description:
        'Visibility affects both layout and accessibility. hidden removes layout and accessibility exposure, invisible preserves space, and sr-only serves assistive technology.',
      exampleTitle: 'Hide while preserving space',
      exampleDescription:
        'Toggle the switch to observe invisible. The content disappears visually but retains its space. Use Vue v-if for conditional rendering.',
      code: `<div :class="visible ? 'visible' : 'invisible'">Reserved space</div>\n<span class="sr-only">Accessible description</span>\n<aside class="hidden lg:block">Desktop navigation</aside>`,
      rows: [
        {
          name: 'hidden / block',
          type: 'display',
          default: 'none / block',
          description: 'Remove or restore layout and accessibility exposure.',
        },
        {
          name: 'visible / invisible',
          type: 'visibility',
          default: 'Space retained',
          description: 'Toggle visual visibility while retaining layout.',
        },
        {
          name: 'sr-only',
          type: 'clip / position',
          default: 'Screen readers',
          description: 'Visually hidden text that remains available to assistive technology.',
        },
        {
          name: 'opacity-0',
          type: 'opacity',
          default: '0',
          description: 'Only transparent; the element retains space and may remain interactive.',
        },
      ],
    },
    positioning: {
      title: 'Positioning',
      description:
        'Prefer document flow, Flex, and Grid. Reserve positioning for badges, overlays, and sticky navigation with an explicit layer system.',
      exampleTitle: 'Relative container and absolute badge',
      exampleDescription:
        'A relative parent establishes the containing block for an absolute badge. Do not patch ordinary layouts with arbitrary top or left values.',
      code: `<div class="relative rounded-xl border p-6">\n  <span class="absolute top-3 right-3">New</span>\n  Content\n</div>\n\n<header class="sticky top-0 z-40">Navigation</header>`,
      rows: [
        {
          name: 'relative',
          type: 'position',
          default: 'relative',
          description: 'Retain document flow and establish a positioning context.',
        },
        {
          name: 'absolute',
          type: 'position',
          default: 'absolute',
          description: 'Place badges and decoration relative to a container.',
        },
        {
          name: 'sticky top-0',
          type: 'position',
          default: 'sticky',
          description: 'Keep navigation visible while scrolling.',
        },
        {
          name: 'z-40 / z-50',
          type: 'z-index',
          default: 'Semantic layers',
          description: 'Header 40 and mobile drawer 50 instead of arbitrary large values.',
        },
      ],
    },
  },
}

// Stores
const route = useRoute()
const { locale } = useI18n()

// Refs
const showContent = ref(true)
const viewportWidth = ref(window.innerWidth)

// Functions
//==============================================================================
// Helpers
// Computed
const key = computed(() => route.meta.styleKey as StyleKey)
const breakpoint = computed(() =>
  viewportWidth.value >= 1536
    ? '2xl'
    : viewportWidth.value >= 1280
      ? 'xl'
      : viewportWidth.value >= 1024
        ? 'lg'
        : viewportWidth.value >= 768
          ? 'md'
          : viewportWidth.value >= 640
            ? 'sm'
            : 'base',
)
const guide = computed(() => content[locale.value === 'zh' ? 'zh' : 'en'][key.value])

// Methods
// Event Handlers
const updateWidth = () => (viewportWidth.value = window.innerWidth)

// Lifecycle Hooks
//==============================================================================
onMounted(() => window.addEventListener('resize', updateWidth))
onBeforeUnmount(() => window.removeEventListener('resize', updateWidth))

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
