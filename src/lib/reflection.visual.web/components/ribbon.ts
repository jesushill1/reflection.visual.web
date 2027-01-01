import { ref, watch, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import type { RvRibbonLabels, RvRibbonOverflow, RvTabItem } from '../types'
import type { RvTone } from '../theme'

export interface RibbonTab extends RvTabItem {
  element?: HTMLElement
  accent?: RvTone
}
export const ribbonKey: InjectionKey<{
  active: ComputedRef<string>
  classic: ComputedRef<boolean>
  labels: ComputedRef<RvRibbonLabels>
  tabs: ComputedRef<RibbonTab>[]
  finish: () => void
}> = Symbol('ribbon')
export const contextKey: InjectionKey<{ label: string; color: RvTone }> = Symbol('ribbonContext')

// Full, compact, icon-only, group popup, shared overflow.
export type Scale = 0 | 1 | 2 | 3 | 4
export interface RibbonGroup {
  props: { priority: number; collapsible: boolean; overflow: RvRibbonOverflow }
  scale: Ref<Scale>
}
export const rowKey: InjectionKey<{
  groups: RibbonGroup[]
  more: Ref<HTMLElement | undefined>
  measure: () => void
}> = Symbol('ribbonRow')
export const scaleKey: InjectionKey<Ref<Scale>> = Symbol('ribbonScale')
export const smallKey: InjectionKey<boolean> = Symbol('ribbonSmall')

// Native light dismissal runs before click. Remember a press on the open trigger.
export function useRibbonPopup(target: Ref<HTMLElement | undefined>) {
  const open = ref(false)
  let pressedOpen = false
  function remember() {
    pressedOpen = open.value
  }
  function toggle(event: MouseEvent) {
    const el = target.value
    if (!el) return
    if (el.matches(':popover-open')) el.hidePopover()
    else if (!event.detail || !pressedOpen) showRibbonPopup(el, event.currentTarget as HTMLElement)
    pressedOpen = false
  }
  watch(target, (el, _, cleanup) => {
    open.value = false
    if (!el) return
    function dismiss(e: Event) {
      if (e.target instanceof Node && el?.contains(e.target)) return
      if (el?.matches(':popover-open')) el.hidePopover()
    }
    function stop() {
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', dismiss, true)
    }
    function sync() {
      open.value = !!el?.matches(':popover-open')
      if (!open.value) return stop()
      window.addEventListener('resize', dismiss)
      window.addEventListener('scroll', dismiss, true)
    }
    el.addEventListener('toggle', sync)
    cleanup(() => {
      el.removeEventListener('toggle', sync)
      stop()
    })
  })
  return { open, remember, toggle }
}

export function showRibbonPopup(el: HTMLElement, anchor: HTMLElement, matchWidth = false) {
  const rect = anchor.getBoundingClientRect()
  if (matchWidth) el.style.width = rect.width + 'px'
  el.showPopover()
  el.style.left = Math.max(4, Math.min(rect.left, window.innerWidth - el.offsetWidth - 4)) + 'px'
  const below = rect.bottom + 3
  el.style.top =
    Math.max(
      4,
      below + el.offsetHeight > window.innerHeight - 4 ? rect.top - el.offsetHeight - 3 : below,
    ) + 'px'
  if (!matchWidth)
    el.querySelector<HTMLElement>(
      'button:enabled,select:enabled,input:enabled,[tabindex="0"]',
    )?.focus({ preventScroll: true })
}
