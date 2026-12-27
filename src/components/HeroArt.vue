<template>
  <svg
    class="pointer-events-none absolute inset-y-0 right-0 h-full w-[70%]"
    viewBox="0 0 880 260"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        v-for="(colors, i) in palettes"
        :id="'silk' + i"
        :key="i"
        x1="0"
        y1="0"
        x2="0.95"
        y2="0.25"
      >
        <stop
          v-for="(color, n) in colors"
          :key="n"
          :offset="n / (colors.length - 1)"
          :stop-color="color"
        />
      </linearGradient>
      <linearGradient id="glaze" x2="0" y2="1">
        <stop stop-color="#fff" stop-opacity=".86" />
        <stop offset=".22" stop-color="#fff" stop-opacity=".1" />
        <stop offset=".68" stop-color="#002cbc" stop-opacity=".17" />
        <stop offset="1" stop-color="#fff" stop-opacity=".45" />
      </linearGradient>
      <linearGradient id="fade">
        <stop stop-color="white" stop-opacity="0" />
        <stop offset=".36" stop-color="white" />
      </linearGradient>
      <mask id="veil"><rect width="880" height="260" fill="url(#fade)" /></mask>
    </defs>
    <g mask="url(#veil)">
      <g v-for="(band, i) in bands" :key="i">
        <path :d="band.shape" :fill="'url(#silk' + i + ')'" />
        <path :d="band.shape" fill="url(#glaze)" opacity=".65" />
        <path
          v-for="(d, n) in band.lines"
          :key="n"
          :d="d"
          fill="none"
          stroke="white"
          :opacity="n === 0 ? 0.85 : 0.12 + 0.36 * Math.pow(1 - n / band.lines.length, 4)"
          :stroke-width="n === 0 ? 1.6 : 0.65"
        />
      </g>
    </g>
  </svg>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
// Emits
// Constants
// Each ribbon spans two cubic Bézier curves. Interpolate their control points for the fine highlights.
const palettes = [
  ['#ecf7ff', '#a5d3ff', '#ebf3ff', '#a4b7ff', '#d9daff'],
  ['#cde6ff', '#67c6ff', '#4f97ff', '#beceff', '#8489ff'],
  ['#e1f6ff', '#69c8ff', '#1b75f6', '#164be3', '#7572ff'],
  ['#ebfaff', '#c4eeff', '#5fb2ff', '#3258ed', '#9982ff'],
  ['#ddf4ff', '#7cdcff', '#1386fa', '#254dd7', '#7389ff'],
  ['#caf1ff', '#97ebff', '#4ec5ff', '#317ffc', '#5162f7'],
]
const bands = [
  ribbon(
    [40, 260, 330, 196, 340, -70, 564, -2, 680, 34, 713, 186, 930, 47],
    [40, 420, 330, 325, 368, 12, 550, 54, 701, 87, 727, 289, 930, 140],
    12,
  ),
  ribbon(
    [90, 320, 325, 198, 469, 275, 585, 78, 683, -90, 819, -36, 960, 14],
    [90, 430, 325, 275, 489, 350, 626, 146, 738, -29, 793, 189, 960, 72],
    24,
  ),
  ribbon(
    [0, 318, 336, 365, 375, 26, 555, 36, 714, 45, 740, 269, 942, 113],
    [0, 407, 336, 440, 397, 85, 561, 94, 717, 103, 779, 324, 942, 195],
    32,
  ),
  ribbon(
    [35, 257, 302, 278, 361, 16, 528, 38, 666, 56, 626, 353, 930, 182],
    [35, 364, 326, 365, 410, 28, 543, 96, 682, 167, 624, 423, 930, 242],
    20,
  ),
  ribbon(
    [40, 314, 306, 180, 483, 399, 623, 141, 714, -27, 808, -14, 950, 68],
    [40, 373, 384, 244, 521, 411, 662, 214, 781, 48, 842, 63, 950, 132],
    28,
  ),
  ribbon(
    [10, 305, 261, 173, 472, 402, 686, 177, 801, 56, 870, 83, 955, 122],
    [10, 404, 261, 209, 501, 505, 716, 255, 806, 150, 870, 209, 955, 236],
    22,
  ),
]

// Stores
// Refs

// Functions
//==============================================================================
// Helpers
function ribbon(a: number[], b: number[], count: number) {
  const curve = (p: number[]) => 'M' + p.slice(0, 2).join(' ') + ' C' + p.slice(2).join(' ')
  const back: number[] = []
  for (let j = b.length - 2; j >= 0; j -= 2) back.push(b[j]!, b[j + 1]!)
  return {
    shape: curve(a) + ' L' + curve(back).slice(1) + ' Z',
    lines: Array.from({ length: count }, (_, i) =>
      curve(a.map((v, j) => v + ((b[j]! - v) * i) / count)),
    ),
  }
}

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
