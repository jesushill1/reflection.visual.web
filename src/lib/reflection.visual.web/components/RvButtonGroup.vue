<template>
  <div
    role="group"
    class="rv-btn-group isolate inline-flex max-w-full items-stretch rounded-md [&>button]:rounded-none! [&>button]:shadow-none [&>button:focus-visible]:z-10!"
    :class="[
      vertical
        ? 'flex-col [&>button:first-child]:rounded-t-md! [&>button:last-child]:rounded-b-md! [&>.rv-btn+.rv-btn]:-mt-px'
        : '[&>button:first-child]:rounded-s-md! [&>button:last-child]:rounded-e-md! [&>.rv-btn+.rv-btn]:-ms-px',
      dense && '[&>button]:min-h-7! [&>button]:px-2!',
      divider &&
        (vertical
          ? '[&>button+button:not(.rv-btn--outline,.rv-btn--secondary)]:border-t-current/35'
          : '[&>button+button:not(.rv-btn--outline,.rv-btn--secondary)]:border-s-current/35'),
    ]"
  >
    <slot />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvButtonGroup' })
defineProps<{ vertical?: boolean; dense?: boolean; divider?: boolean }>()

// Emits
// Constants
// Stores
// Refs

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
<style lang="css" scoped>
/* Keep the shared edge above a neighboring fill or optional divider. */
.rv-btn-group > :deep(:is(.rv-btn--outline, .rv-btn--secondary)) {
  z-index: 1;

  &:enabled:hover {
    z-index: 2;
  }
}
</style>
