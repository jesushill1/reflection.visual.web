<template>
  <div class="w-full">
    <ol class="flex gap-2" :class="vertical ? 'flex-col' : 'flex-wrap items-center'">
      <li
        v-for="(item, i) in steps"
        :key="item"
        class="flex items-center gap-2"
        :class="!vertical && i < steps.length - 1 ? 'flex-1' : ''"
      >
        <button
          type="button"
          :disabled="!headerNav"
          :aria-current="model === i + 1 ? 'step' : undefined"
          class="flex items-center gap-2 text-sm whitespace-nowrap"
          :class="model === i + 1 ? 'font-bold text-primary-700' : 'text-ink-600'"
          @click="goTo(i + 1)"
        >
          <span
            class="grid place-items-center rounded-full font-semibold"
            :class="[
              dense ? 'size-6 text-xs' : 'size-8',
              i < model ? 'bg-primary-600 text-[color:var(--on-primary,white)]' : 'bg-ink-100',
            ]"
            ><i v-if="i + 1 < model" class="bi bi-check-lg" /><template v-else>{{
              i + 1
            }}</template></span
          >{{ item }}
        </button>
        <span v-if="!vertical && i < steps.length - 1" class="h-px min-w-2 flex-1 bg-ink-300" />
      </li>
    </ol>
    <div v-if="$slots.default" class="mt-4">
      <slot :step="model" :next="next" :previous="previous" />
    </div>
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvStepper' })
const props = defineProps<{
  steps: string[]
  headerNav?: boolean
  vertical?: boolean
  dense?: boolean
}>()
const model = defineModel<number>({ default: 1 })

// Emits
// Constants
// Stores
// Refs

// Functions
//==============================================================================
// Helpers
// Computed
// Methods
function goTo(n: number) {
  model.value = Math.max(1, Math.min(props.steps.length, Math.round(n)))
}
function next() {
  goTo(model.value + 1)
}
function previous() {
  goTo(model.value - 1)
}
defineExpose({ goTo, next, previous })

// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
