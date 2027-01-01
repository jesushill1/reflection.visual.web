<template>
  <div class="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
    <div class="w-40">
      <RvSelect v-model="mode" :options="modes" dense :aria-label="t('显示模式', 'Display mode')" />
    </div>
    <div class="w-40">
      <RvSelect
        v-model="variant"
        dense
        :aria-label="t('选项卡样式', 'Tab style')"
        :options="[
          { value: 'line', label: t('标签式', 'Tabbed') },
          { value: 'underline', label: t('底部指示线式', 'Underline') },
        ]"
      />
    </div>
    <RvSwitch v-model="dense" dense :label="t('紧凑', 'Dense')" />
    <RvSwitch v-model="narrow" dense :label="t('窄窗口', 'Narrow window')" />
  </div>
  <div class="mx-auto w-full min-w-0" :class="narrow ? 'max-w-96' : ''">
    <RvRibbon
      v-model="tab"
      v-model:mode="mode"
      :variant="variant"
      :dense="dense"
      :labels="labels"
      :aria-label="t('示波器', 'Scope')"
    >
      <template #start>
        <RvRibbonQuickAccess :label="t('快速访问', 'Quick access')">
          <RvRibbonButton
            :label="running ? t('暂停', 'Pause') : t('开始', 'Run')"
            :icon="running ? 'pause-fill' : 'play-fill'"
            :color="running ? 'warning' : 'positive'"
            @click="running = !running"
          />
        </RvRibbonQuickAccess>
      </template>
      <template #default="{ classic }">
        <RvRibbonTab name="home" :label="t('常用', 'Home')">
          <RvRibbonGroup
            :label="t('采集', 'Capture')"
            icon="activity"
            :priority="100"
            overflow="never"
            :collapsible="false"
          >
            <RvRibbonButton
              size="lg"
              icon="skip-end"
              :label="t('单次', 'Single')"
              color="primary"
              @click="single"
            />
            <RvRibbonButton
              size="lg"
              icon="eraser"
              :label="t('清空', 'Clear')"
              :disabled="running || empty"
              @click="empty = true"
            />
          </RvRibbonGroup>
          <RvRibbonGroup :label="t('缩放', 'Zoom')" :priority="40" icon="zoom-in">
            <RvRibbonButton
              size="lg"
              icon="arrows-fullscreen"
              :label="t('适应窗口', 'Fit')"
              @click="zoom = 1"
            />
            <RvRibbonStack>
              <RvRibbonButton
                icon="zoom-in"
                :label="t('放大', 'Zoom in')"
                :disabled="zoom === 4"
                @click="zoom *= 2"
              />
              <RvRibbonButton
                icon="zoom-out"
                :label="t('缩小', 'Zoom out')"
                :disabled="zoom === 1"
                @click="zoom /= 2"
              />
            </RvRibbonStack>
          </RvRibbonGroup>
          <RvRibbonGroup :label="t('测量', 'Measure')" :priority="20" icon="rulers">
            <RvRibbonButton
              v-model="cursors"
              toggle
              icon="distribute-horizontal"
              :label="t('游标', 'Cursors')"
              size="lg"
            />
            <RvRibbonButton
              icon="graph-up"
              min-size="md"
              :label="t('统计', 'Statistics')"
              split
              :items="metrics"
              :menu-label="t('统计方式', 'Statistic')"
              @click="metric = metric ? '' : 'rms'"
              @select="metric = $event"
            />
          </RvRibbonGroup>
          <RvRibbonGroup
            :label="t('显示', 'Display')"
            :overflow="classic ? 'auto' : 'always'"
            icon="grid"
          >
            <RvRibbonStack>
              <RvRibbonButton v-model="grid" toggle icon="grid-3x3" :label="t('网格', 'Grid')" />
              <RvRibbonButton
                v-model="dots"
                toggle
                icon="bezier2"
                :label="t('采样点', 'Samples')"
              />
            </RvRibbonStack>
          </RvRibbonGroup>
        </RvRibbonTab>
        <RvRibbonTab name="measure" :label="t('测量', 'Measure')">
          <RvRibbonGroup :label="t('时间', 'Time')">
            <RvRibbonButton
              v-model="cursors"
              toggle
              icon="distribute-horizontal"
              :label="t('游标', 'Cursors')"
              size="lg"
            />
          </RvRibbonGroup>
          <RvRibbonGroup :label="t('通道统计', 'Channel statistics')">
            <RvRibbonButton
              v-for="m in metrics"
              :key="m.value"
              :label="m.label"
              :icon="m.icon"
              toggle
              :model-value="metric === m.value"
              @click="metric = metric === m.value ? '' : m.value"
            />
          </RvRibbonGroup>
        </RvRibbonTab>
        <RvRibbonTab name="view" :label="t('视图', 'View')">
          <RvRibbonGroup :label="t('布局', 'Layout')">
            <RvRibbonButton v-model="grid" toggle icon="grid-3x3" :label="t('网格', 'Grid')" />
            <RvRibbonButton v-model="dots" toggle icon="bezier2" :label="t('采样点', 'Samples')" />
            <RvRibbonButton
              icon="layout-split"
              :label="t('排列', 'Arrange')"
              :items="[
                { value: 'overlay', label: t('叠加', 'Overlay') },
                { value: 'split', label: t('分轨', 'Stack') },
              ]"
              @select="stacked = $event === 'split'"
            />
          </RvRibbonGroup>
          <RvRibbonGroup :label="t('时基', 'Timebase')">
            <div class="w-28">
              <RvSelect
                v-model="timebase"
                dense
                :options="['10 ms', '20 ms', '50 ms']"
                :aria-label="t('时基', 'Timebase')"
              />
            </div>
          </RvRibbonGroup>
        </RvRibbonTab>
        <RvRibbonContext v-if="channel !== null" :label="'CH' + (channel + 1)" color="info">
          <RvRibbonTab name="channel" :label="t('通道工具', 'Channel')">
            <RvRibbonGroup :label="t('线型', 'Style')">
              <RvRibbonButton
                v-model="thick[channel]"
                toggle
                icon="type-bold"
                :label="t('加粗', 'Thick')"
              />
              <RvRibbonButton
                v-model="dashed[channel]"
                toggle
                icon="dash-lg"
                :label="t('虚线', 'Dashed')"
              />
            </RvRibbonGroup>
            <RvRibbonGroup :label="t('选择', 'Selection')">
              <RvRibbonButton
                icon="x-lg"
                :label="t('取消选择', 'Deselect')"
                @click="channel = null"
              />
            </RvRibbonGroup>
          </RvRibbonTab>
        </RvRibbonContext>
      </template>
    </RvRibbon>
    <div class="flex flex-wrap items-center gap-2 py-2 text-xs">
      <button
        v-for="(color, i) in colors"
        :key="color"
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 font-mono hover:bg-ink-100"
        :class="channel === i ? 'bg-primary-100 text-primary-700' : 'text-ink-700'"
        :aria-pressed="channel === i"
        @click="channel = channel === i ? null : i"
      >
        <span :style="{ background: color }" class="h-1 w-3 rounded"></span>debug_fsig{{ i }}
      </button>
      <span class="ml-auto text-ink-600" aria-live="polite"
        >{{ running ? t('采集中', 'Running') : t('已暂停', 'Paused') }} ·
        {{ parseInt(timebase) / zoom }} ms/div</span
      >
    </div>
    <div class="relative h-48 overflow-hidden rounded-md bg-slate-950">
      <svg
        class="size-full"
        viewBox="0 0 600 180"
        preserveAspectRatio="none"
        role="img"
        :aria-label="t('示例波形', 'Example waveforms')"
      >
        <g v-if="grid" stroke="#24334a">
          <path v-for="i in 9" :key="i" :d="'M' + i * 60 + ' 0v180'" />
          <path v-for="i in 7" :key="i" :d="'M0 ' + i * 22.5 + 'h600'" />
        </g>
        <g
          v-for="(line, i) in lines"
          :key="i"
          :opacity="channel === null || channel === i ? 1 : 0.42"
        >
          <polyline
            :points="line"
            :stroke="colors[i]"
            :stroke-width="thick[i] ? 4 : 2"
            :stroke-dasharray="dashed[i] ? '6 4' : undefined"
            vector-effect="non-scaling-stroke"
            fill="none"
          />
          <polyline
            v-if="dots"
            :points="line"
            :stroke="colors[i]"
            stroke-linecap="round"
            stroke-dasharray="0 14"
            stroke-width="5"
            fill="none"
          />
        </g>
        <path v-if="cursors" d="M180 0v180M360 0v180" stroke="#eef3fa" stroke-dasharray="5 4" />
      </svg>
      <span class="absolute top-2 right-3 font-mono text-xs text-white">{{ readout }}</span>
    </div>
    <p class="mt-2 text-xs text-ink-600">
      {{
        t(
          '点击信号名称显示通道工具。聚焦功能区后按 Ctrl + F1 收起或恢复。',
          'Select a signal to reveal Channel tools. Press Ctrl + F1 within the ribbon to collapse or restore it.',
        )
      }}
    </p>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref, watch, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  RvRibbon,
  RvRibbonTab,
  RvRibbonGroup,
  RvRibbonStack,
  RvRibbonButton,
  RvRibbonContext,
  RvRibbonQuickAccess,
  RvSelect,
  RvSwitch,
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
const t = (zh: string, en: string) => (locale.value === 'zh' ? zh : en)
const mode = ref<RvRibbonMode>('classic'),
  tab = ref('home')
const variant = ref<'line' | 'underline'>('line')
const dense = ref(false),
  narrow = ref(false),
  running = ref(false),
  empty = ref(false)
const dots = ref(false),
  grid = ref(true),
  stacked = ref(false),
  cursors = ref(false)
const zoom = ref(1),
  phase = ref(0),
  metric = ref(''),
  timebase = ref('20 ms')
const colors = ['#24bee8', '#ffb436']
const channel = ref<number | null>(null),
  thick = ref([false, false]),
  dashed = ref([false, false])
let timer: number | undefined

// Functions
//==============================================================================
// Helpers
// Computed
const modes = computed(() => [
  { value: 'classic', label: t('经典', 'Classic') },
  { value: 'simplified', label: t('简化', 'Simplified') },
  { value: 'collapsed', label: t('收起', 'Collapsed') },
])
const labels = computed(() =>
  locale.value === 'zh'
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
const metrics = computed(() => [
  { value: 'rms', icon: 'activity', label: t('有效值', 'RMS') },
  { value: 'pp', icon: 'arrow-down-up', label: t('峰峰值', 'Peak to peak') },
  { value: 'avg', icon: 'percent', label: t('平均值', 'Mean') },
])
const waves = computed(() =>
  colors.map((_, i) =>
    Array.from({ length: 301 }, (_, x) => {
      const a = phase.value + (x * parseInt(timebase.value) * Math.PI) / (1000 * zoom.value)
      return i ? 0.57 * Math.sin(a - 1.3) : 0.85 * Math.sin(a) + 0.08 * Math.sin(3 * a)
    }),
  ),
)
const lines = computed(() =>
  empty.value
    ? []
    : waves.value.map((wave, i) =>
        wave
          .map((y, x) => [2 * x, stacked.value ? 45 + 90 * i - y * 42 : 90 - y * 85].join(','))
          .join(' '),
      ),
)
const readout = computed(() => {
  if (empty.value) return t('等待采集', 'Waiting')
  const i = channel.value ?? 0,
    values = waves.value[i]!
  const value =
    metric.value === 'pp'
      ? Math.max(...values) - Math.min(...values)
      : metric.value === 'avg'
        ? values.reduce((a, b) => a + b) / values.length
        : Math.sqrt(values.reduce((a, b) => a + b * b, 0) / values.length)
  return [
    cursors.value ? 'Δt ' + (3 * parseInt(timebase.value)) / zoom.value + ' ms' : '',
    metric.value
      ? 'CH' +
        (i + 1) +
        ' ' +
        metric.value.toUpperCase() +
        ' ' +
        (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3)
      : '',
  ]
    .filter(Boolean)
    .join(' · ')
})
// Methods
function single() {
  running.value = false
  empty.value = false
  phase.value += 0.5
}
// Event Handlers

// Lifecycle Hooks
//==============================================================================
onBeforeUnmount(() => window.clearInterval(timer))
// Watchers
//==============================================================================
watch(running, (value) => {
  window.clearInterval(timer)
  if (value) {
    empty.value = false
    timer = window.setInterval(() => {
      phase.value += 0.18
    }, 100)
  }
})
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
