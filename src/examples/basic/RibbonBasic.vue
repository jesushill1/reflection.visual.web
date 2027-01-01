<template>
  <RvRibbon v-model="tab" v-model:mode="mode" :labels="labels" dense>
    <template #default="{ classic }">
      <RvRibbonTab name="home" :label="zh ? '常用' : 'Home'">
        <RvRibbonGroup :label="zh ? '历史' : 'History'" :priority="10">
          <RvRibbonButton
            :label="zh ? '撤销' : 'Undo'"
            icon="arrow-counterclockwise"
            size="lg"
            :disabled="count === 0"
            @click="count--"
          />
          <RvRibbonButton
            :label="zh ? '添加' : 'Add'"
            icon="plus-square"
            size="lg"
            @click="count++"
          />
        </RvRibbonGroup>
        <RvRibbonGroup :label="zh ? '格式' : 'Format'">
          <RvRibbonStack>
            <RvRibbonButton v-model="bold" toggle icon="type-bold" :label="zh ? '加粗' : 'Bold'" />
            <RvRibbonButton
              v-model="italic"
              toggle
              icon="type-italic"
              :label="zh ? '斜体' : 'Italic'"
            />
          </RvRibbonStack>
        </RvRibbonGroup>
        <RvRibbonGroup :label="zh ? '工具' : 'Tools'" :overflow="classic ? 'auto' : 'always'">
          <RvRibbonButton icon="eraser" :label="zh ? '重置' : 'Reset'" @click="reset" />
        </RvRibbonGroup>
      </RvRibbonTab>
      <RvRibbonTab name="view" :label="zh ? '视图' : 'View'">
        <RvRibbonGroup :label="zh ? '显示' : 'Display'">
          <RvRibbonButton
            v-model="underline"
            toggle
            icon="type-underline"
            :label="zh ? '下划线' : 'Underline'"
          />
          <RvRibbonButton
            v-model="highlight"
            toggle
            icon="highlighter"
            :label="zh ? '突出显示' : 'Highlight'"
          />
        </RvRibbonGroup>
      </RvRibbonTab>
    </template>
    <template #end
      ><span
        aria-live="polite"
        class="mr-1 px-1 text-sm text-primary-700 tabular-nums"
        :class="{ 'font-bold': bold, italic, underline, 'bg-primary-100': highlight }"
        >Aa {{ count }}</span
      ></template
    >
  </RvRibbon>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  RvRibbon,
  RvRibbonTab,
  RvRibbonGroup,
  RvRibbonButton,
  RvRibbonStack,
  type RvRibbonMode,
} from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props

// Emits

// Constants
// Stores
// Refs
const { locale } = useI18n()
const tab = ref('home'),
  mode = ref<RvRibbonMode>('simplified')
const count = ref(1),
  bold = ref(false),
  italic = ref(false),
  underline = ref(false),
  highlight = ref(false)

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')
const labels = computed(() =>
  zh.value
    ? {
        classic: '经典',
        simplified: '简化',
        collapsed: '收起',
        mode: '功能区布局',
        more: '更多命令',
        tabs: '全部选项卡',
      }
    : {},
)
// Methods
function reset() {
  count.value = 0
  bold.value = false
  italic.value = false
  underline.value = false
  highlight.value = false
}
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
