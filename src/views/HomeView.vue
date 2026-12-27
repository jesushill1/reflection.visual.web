<template>
  <div class="mx-auto max-w-[1580px] px-4 py-5 sm:px-7 sm:py-7 lg:px-10 lg:py-8">
    <section
      class="relative isolate overflow-hidden rounded-2xl bg-linear-to-r from-[#eaf4ff] via-[#e3f2ff] to-[#d3e6ff] px-6 py-8 ring-1 ring-inset ring-sky-900/5 sm:px-10 sm:py-10 lg:px-12 lg:py-11"
    >
      <HeroArt class="-z-10 opacity-35 sm:opacity-100 max-md:translate-x-[22%]" />
      <div class="flex flex-wrap items-center gap-3.5">
        <h1
          class="text-[clamp(1.8rem,3.4vw,3.25rem)] leading-[1.18] font-extrabold tracking-[-0.045em] text-[#102349]"
        >
          Reflection Visual
        </h1>
        <span
          class="rounded-full border border-blue-200/80 bg-white/65 px-2.5 py-1 text-xs font-bold text-primary-700"
          >v0.1.0</span
        >
      </div>
      <p
        class="mt-3 max-w-[28rem] text-balance text-sm leading-6 font-medium text-[#3e5371] sm:text-base"
      >
        {{
          zh
            ? '基于 Vue 3 和 Tailwind\u00a0CSS 的 Fluent 风格组件库'
            : 'A Fluent-style component library for Vue 3 and Tailwind\u00a0CSS.'
        }}
      </p>
      <div class="mt-7 flex flex-wrap gap-3">
        <RouterLink
          to="/document"
          class="inline-flex h-10 items-center gap-2 rounded-md bg-primary-600 px-4 text-sm font-semibold text-[color:var(--on-primary,white)] shadow-xs transition hover:bg-primary-700 sm:px-5"
          >{{ zh ? '快速开始' : 'Get started' }}<i aria-hidden="true" class="bi bi-arrow-right"
        /></RouterLink>
        <RouterLink
          to="/example"
          class="inline-flex h-10 items-center gap-2 rounded-md border border-blue-200/70 bg-white/90 px-4 text-sm font-semibold text-ink-800 shadow-xs transition hover:bg-white sm:px-5"
          ><i aria-hidden="true" class="bi bi-code-slash text-base" />{{
            zh ? '查看示例' : 'Examples'
          }}</RouterLink
        >
      </div>
    </section>
    <section class="mt-8">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 class="flex items-center gap-2.5 text-[22px] font-bold tracking-tight text-ink-900">
          {{ zh ? '组件总览' : 'Components'
          }}<span
            class="rounded-md bg-[#e7edf5] px-2 py-0.5 text-[13px] font-semibold text-ink-600"
            >{{ filtered.length }}</span
          >
        </h2>
        <div class="flex w-full items-center gap-3 sm:w-auto">
          <div class="flex-1 sm:w-56">
            <RvInput
              v-model="query"
              size="sm"
              clearable
              :placeholder="zh ? '搜索组件' : 'Find a component'"
              :aria-label="zh ? '搜索组件' : 'Find a component'"
              ><template #prefix><i aria-hidden="true" class="bi bi-search text-sm" /></template
            ></RvInput>
          </div>
          <div class="flex gap-0.5 rounded-lg border border-ink-200 bg-white p-[3px]">
            <button
              v-for="(name, index) in [zh ? '网格' : 'Grid', zh ? '列表' : 'List']"
              :key="name"
              :aria-label="name"
              :title="name"
              :aria-pressed="listMode === !!index"
              class="grid h-7 w-8 place-items-center rounded-[5px]"
              :class="
                listMode === !!index
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-ink-500 hover:bg-ink-100'
              "
              @click="listMode = !!index"
            >
              <i :class="['bi', index ? 'bi-list-ul' : 'bi-grid']" />
            </button>
          </div>
        </div>
      </div>
      <div
        class="mt-3 mb-5 flex gap-6 overflow-auto border-b border-ink-200 [scrollbar-width:none] sm:gap-8"
      >
        <button
          v-for="(name, index) in categories"
          :key="name"
          :aria-pressed="category === index"
          class="relative shrink-0 px-0.5 pt-2 pb-3 text-sm transition-colors hover:text-primary-600"
          :class="
            category === index ? 'font-semibold text-primary-600' : 'font-medium text-ink-600'
          "
          @click="category = index"
        >
          {{ name
          }}<span
            v-if="category === index"
            class="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-primary-600"
          />
        </button>
      </div>
      <div
        v-if="filtered.length"
        class="grid gap-4 xl:gap-5"
        :class="
          listMode
            ? 'grid-cols-1'
            : 'grid-cols-1 min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        "
      >
        <article
          v-for="item in filtered"
          :key="item.key"
          class="group relative flex min-w-0 focus-within:z-10 rounded-xl border border-ink-200 bg-white shadow-[0_2px_4px_rgba(25,51,89,0.025)] transition hover:border-blue-300 hover:shadow-soft"
          :class="listMode ? 'flex-col sm:flex-row sm:items-center' : 'flex-col'"
        >
          <RouterLink
            :to="componentPath(item.key)"
            class="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-5 text-base font-bold text-ink-900 after:absolute after:inset-0 after:rounded-xl group-hover:text-primary-700"
            :class="listMode ? 'pt-4 sm:w-2/5 sm:py-5' : 'pt-4.5'"
            >{{ item.name
            }}<span v-if="zh" class="whitespace-nowrap text-[13px] font-normal text-ink-500">{{
              item.zh
            }}</span
            ><i
              aria-hidden="true"
              class="bi bi-chevron-right ml-auto text-xs text-ink-400 group-hover:text-primary-600"
          /></RouterLink>
          <div
            class="pointer-events-none relative flex min-w-0 flex-1 items-center justify-center px-6 py-5 *:pointer-events-auto"
            :class="listMode ? 'min-h-20' : 'min-h-30 pb-7'"
          >
            <div
              v-if="item.key === 'rich-text-editor' && !editorReady"
              ref="editorTargets"
              class="h-24 w-full rounded-md bg-ink-50"
            ></div>
            <ControlPreview v-else :control="item.key" />
          </div>
        </article>
      </div>
      <div v-else class="py-16 text-center text-sm text-ink-500">
        {{ zh ? '未找到匹配的组件' : 'No components found'
        }}<button class="ml-4 text-primary-600" @click="reset">
          {{ zh ? '重置筛选' : 'Reset filters' }}
        </button>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, useTemplateRef, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { RvInput } from '@/lib/reflection.visual.web'
import { components, componentPath, groups } from '@/catalog'
import { listMode } from '@/preferences'
import ControlPreview from '@/components/ControlPreview.vue'
import HeroArt from '@/components/HeroArt.vue'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Stores
const { locale } = useI18n()

// Refs
const category = ref(0)
const query = ref('')
const editorTargets = useTemplateRef<HTMLElement[]>('editorTargets')
const editorReady = ref(typeof IntersectionObserver === 'undefined')

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const categories = computed(() => [
  zh.value ? '全部' : 'All',
  ...groups.map((g) => (zh.value ? g.zh : g.en)),
])
const filtered = computed(() =>
  components.filter(
    (c) =>
      (category.value === 0 || c.group === category.value - 1) &&
      ('rv' + c.name + ' ' + c.zh + ' ' + c.key)
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
  ),
)

// Methods
function reset() {
  category.value = 0
  query.value = ''
}
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
watchEffect(
  (onCleanup) => {
    const target = editorTargets.value?.[0]
    if (!target || editorReady.value) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) editorReady.value = true
      },
      { rootMargin: '240px' },
    )
    observer.observe(target)
    onCleanup(() => observer.disconnect())
  },
  { flush: 'post' },
)
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
