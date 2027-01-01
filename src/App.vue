<template>
  <div class="min-h-dvh pb-16 sm:pl-[60px] sm:pb-0">
    <ModuleRail :modules="modules" :active="active" :zh="zh" @settings="panel = 'settings'" />
    <SiteHeader :items="crumbs" :docs="active === 'document'" @panel="panel = $event" />
    <div class="flex items-start">
      <aside
        v-if="active === 'document'"
        class="sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-ink-200 bg-white [scrollbar-width:thin] lg:block"
      >
        <DocsSidebar :nodes="nodes" />
      </aside>
      <main id="main-content" class="min-w-0 flex-1"><RouterView :key="route.path" /></main>
    </div>
    <RvDialog
      v-model="open"
      :label="panelTitle"
      :close-label="zh ? '关闭' : 'Close'"
      @show="focusSearch"
    >
      <DocsSidebar v-if="panel === 'tree'" :nodes="nodes" @navigate="panel = ''" />
      <div v-else-if="panel === 'search'" class="space-y-3">
        <RvInput
          ref="search"
          v-model="query"
          :aria-label="panelTitle"
          :placeholder="zh ? '搜索组件、指南或示例' : 'Search components, guides or examples'"
          clearable
          @keydown.enter="results[0] && navigate(results[0].id)"
          ><template #prefix><i class="bi bi-search" /></template
        ></RvInput>
        <div class="max-h-[48dvh] overflow-y-auto">
          <button
            v-for="page in results"
            :key="page.id"
            class="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-primary-50 focus:bg-primary-50"
            @click="navigate(page.id)"
          >
            {{ page.label }}<i class="bi bi-chevron-right text-xs text-ink-400" />
          </button>
          <p v-if="!results.length" class="py-6 text-center text-ink-500">
            {{ zh ? '未找到结果' : 'No results' }}
          </p>
        </div>
      </div>
      <div v-else-if="panel === 'settings'" class="space-y-5">
        <div class="flex items-center justify-between gap-6 text-sm">
          <span class="shrink-0">{{ zh ? '界面语言' : 'Language' }}</span>
          <div class="w-44">
            <RvSelect
              :aria-label="zh ? '界面语言' : 'Language'"
              :model-value="locale"
              :options="languages"
              @update:model-value="setLocale($event === 'en' ? 'en' : 'zh')"
            />
          </div>
        </div>
        <label class="flex items-center justify-between gap-4 text-sm"
          >{{ zh ? '字号' : 'Font size'
          }}<span class="flex w-48 items-center gap-2"
            ><RvSlider v-model="appearance.size" :min="12" :max="22" /><output
              class="shrink-0 font-mono"
              >{{ appearance.size }}px</output
            ></span
          ></label
        >
        <div class="flex items-center justify-between gap-4 text-sm">
          <span>{{ zh ? '字体' : 'Font family' }}</span>
          <div class="w-48">
            <RvSelect
              v-model="appearance.font"
              :aria-label="zh ? '字体' : 'Font family'"
              :options="fontOptions(zh)"
            />
          </div>
        </div>
        <div class="flex items-center justify-between gap-4 text-sm">
          <span>{{ zh ? '品牌色' : 'Brand color' }} · Primary</span
          ><RvColor :alpha="false" v-model="appearance.light.primary" label="Primary" />
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="c in ['#096edb', '#6345d7', '#be226d', '#c04721', '#147761', '#334155']"
            :key="c"
            class="size-7 rounded-full"
            :style="{ background: c }"
            :class="appearance.light.primary === c ? 'ring-2 ring-ink-400 ring-offset-2' : ''"
            :aria-label="c"
            @click="appearance.light.primary = c"
          />
        </div>
        <div
          class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ink-200 bg-ink-50 p-3"
        >
          <span class="text-sm">{{ zh ? '实时预览' : 'Live preview' }} Aa</span
          ><RvButton size="sm" @click="navigate('/styles/theme')">{{
            zh ? '编辑主题' : 'Edit theme'
          }}</RvButton>
        </div>
        <button class="text-sm text-primary-700 hover:underline" @click="resetAppearance">
          {{ zh ? '恢复默认外观' : 'Reset appearance' }}
        </button>
        <RvSwitch
          v-model="listMode"
          :label="zh ? '使用列表显示组件' : 'Show components as a list'"
        />
      </div>
      <form v-else-if="panel === 'user'" class="space-y-4" @submit.prevent="saveUser">
        <div class="flex items-center gap-3">
          <RvAvatar size="lg">{{ username.slice(0, 1).toUpperCase() || 'U' }}</RvAvatar>
          <div>
            <strong>{{ username || (zh ? '访客' : 'Guest') }}</strong>
            <p class="text-sm text-ink-500">
              {{ zh ? '个人资料只保存在此浏览器中。' : 'Profile stored in this browser only.' }}
            </p>
          </div>
        </div>
        <RvInput
          v-model="draft"
          :label="zh ? '显示名称' : 'Display name'"
          maxlength="40"
          clearable
        /><RvButton type="submit">{{ zh ? '保存' : 'Save' }}</RvButton>
      </form>
      <div v-else-if="panel === 'help'" class="space-y-4 text-sm">
        <p>
          {{
            zh
              ? '在仪表盘试用控件，点击卡片标题查看示例与 API。'
              : 'Try controls on the dashboard. Open a card title for examples and API details.'
          }}
        </p>
        <p>
          Ctrl / ⌘ + K · {{ zh ? '搜索全站' : 'Search the site' }}<br />Esc ·
          {{ zh ? '关闭弹窗' : 'Close dialog' }}
        </p>
        <RvButton @click="navigate('/document')">{{ t('common.gettingStarted') }}</RvButton>
      </div>
    </RvDialog>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { setLocale } from '@/i18n'
import { components, groups, styles, componentTitle, componentPath } from '@/catalog'
import { listMode, appearance, fontOptions, resetAppearance } from '@/preferences'
import {
  RvColor,
  RvSlider,
  RvAvatar,
  RvButton,
  RvDialog,
  RvInput,
  RvSelect,
  RvSwitch,
  type RvTreeNode,
} from '@/lib/reflection.visual.web'
import SiteHeader from '@/components/SiteHeader.vue'
import DocsSidebar from '@/components/DocsSidebar.vue'
import ModuleRail from '@/components/ModuleRail.vue'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const modules = [
  { id: 'home', path: '/', icon: 'grid', zh: '仪表盘', en: 'Dashboard' },
  { id: 'document', path: '/document', icon: 'book', zh: '文档', en: 'Document' },
  { id: 'example', path: '/example', icon: 'collection', zh: '示例', en: 'Example' },
]
const languages = [
  { value: 'zh', label: '简体中文' },
  { value: 'en', label: 'English' },
]

// Stores
const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()

// Refs
const panel = ref('')
const query = ref('')
const search = ref<InstanceType<typeof RvInput>>()
const username = ref(localStorage.getItem('rv-user') ?? '')
const draft = ref('')

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const open = computed({
  get: () => !!panel.value,
  set: (v: boolean) => {
    if (!v) panel.value = ''
  },
})
const panelTitle = computed(
  () =>
    ({
      user: zh.value ? '用户' : 'User',
      search: zh.value ? '搜索' : 'Search',
      help: zh.value ? '帮助' : 'Help',
      settings: zh.value ? '设置' : 'Settings',
      tree: t('common.docs'),
    })[panel.value] ?? '',
)
const active = computed(() =>
  route.name === 'home' ? 'home' : route.name === 'example' ? 'example' : 'document',
)
const nodes = computed<RvTreeNode[]>(() => [
  { id: '/document', label: t('common.gettingStarted'), icon: 'rocket-takeoff' },
  { id: '/design/language', label: t('nav.designLanguage'), icon: 'palette' },
  {
    id: 'styles',
    label: t('common.cssGuides'),
    children: styles.map((s) => ({ id: '/styles/' + s, label: t('nav.' + s) })),
  },
  ...groups.map((g, i) => ({
    id: 'group' + i,
    label: zh.value ? g.zh + '组件' : g.en,
    children: components
      .filter((c) => c.group === i)
      .map((c) => ({ id: componentPath(c.key), label: componentTitle(c, zh.value) })),
  })),
])
const pages = computed(() => [
  ...modules
    .filter((m) => m.id !== 'document')
    .map((m) => ({ id: m.path, label: zh.value ? m.zh : m.en })),
  ...nodes.value.flatMap((n) => n.children ?? [n]),
])
const results = computed(() =>
  pages.value.filter((p) =>
    (p.label + ' ' + p.id + ' rv' + p.id.split('/').pop()?.replaceAll('-', ''))
      .toLowerCase()
      .includes(query.value.trim().toLowerCase()),
  ),
)
const crumbs = computed(() => {
  const mod = modules.find((m) => m.id === active.value)!
  const current = pages.value.find((p) => p.id === route.path)
  return [
    { label: 'Reflection Visual', href: '/' },
    { label: zh.value ? mod.zh : mod.en, href: mod.path },
    ...(active.value === 'document' && current ? [{ label: current.label }] : []),
  ]
})

// Methods
function navigate(path: string) {
  panel.value = ''
  router.push(path)
}
function saveUser() {
  username.value = draft.value.trim()
  localStorage.setItem('rv-user', username.value)
  panel.value = ''
}
function focusSearch() {
  if (panel.value === 'search') nextTick(() => search.value?.focus())
}
function shortcut(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (!document.querySelector('dialog[open]')) panel.value = 'search'
  }
}

// Event Handlers

// Lifecycle Hooks
//==============================================================================
onMounted(() => window.addEventListener('keydown', shortcut))
onBeforeUnmount(() => window.removeEventListener('keydown', shortcut))

// Watchers
//==============================================================================
watch(panel, () => {
  query.value = ''
  draft.value = username.value
})
watch(
  () => route.path,
  () => (panel.value = ''),
)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
