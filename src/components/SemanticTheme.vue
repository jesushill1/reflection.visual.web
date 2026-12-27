<template>
  <div class="space-y-4">
    <div class="grid gap-4 xl:grid-cols-2">
      <section
        v-for="mode in modes"
        :key="mode"
        class="rounded-xl border p-4"
        :style="themeVars(appearance[mode])"
        :class="
          mode === 'light'
            ? 'border-ink-200 bg-white text-ink-900'
            : 'border-ink-800 bg-ink-900 text-white'
        "
      >
        <div class="mb-4 flex items-center justify-between">
          <h3 class="font-bold capitalize">
            <i class="bi mr-2" :class="mode === 'light' ? 'bi-sun' : 'bi-moon-stars'" />{{ mode }}
          </h3>
          <button
            class="text-xs opacity-80 hover:underline"
            @click="Object.assign(appearance[mode], defaults[mode])"
          >
            {{ zh ? '重置' : 'Reset' }}
          </button>
        </div>
        <div
          v-for="name in tones"
          :key="name"
          class="flex flex-wrap items-center justify-between gap-2 border-t border-current/10 py-2.5"
        >
          <RvColor
            :alpha="false"
            v-model="appearance[mode][name]"
            :label="mode + ' ' + name"
            dense
          />
          <RvBadge rounded :color="name">{{ name }}</RvBadge>
          <RvButton dense :color="name" :label="name" @click="chosen = name" />
        </div>
        <RvBanner class="mt-4" :color="chosen"
          >{{ zh ? '当前预览' : 'Preview' }} · {{ chosen }}</RvBanner
        >
      </section>
    </div>
    <p class="text-sm text-ink-500">
      {{
        zh
          ? '点击色块修改颜色，点击按钮预览提示条。Light 直接应用到网站，Dark 使用独立的深色预览。'
          : 'Edit a swatch or select a button to preview its banner. Light applies to the site. Dark is scoped to this preview.'
      }}
    </p>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { ref } from 'vue'
import { appearance } from '@/preferences'
import { RvBadge, RvButton, RvBanner, RvColor } from '@/lib/reflection.visual.web'
import { defaults, tones, themeVars, type RvTone } from '@/lib/reflection.visual.web/theme'

// Definitions
//==============================================================================
// Props
defineProps<{ zh: boolean }>()

// Emits
// Constants
const modes = ['light', 'dark'] as const

// Stores
// Refs
const chosen = ref<RvTone>('primary')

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
