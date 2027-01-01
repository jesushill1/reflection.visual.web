import type { InjectionKey, Ref } from 'vue'

export const tabPanelsKey: InjectionKey<{
  active: Ref<string>
  group: Readonly<Ref<string | undefined>>
  select: (value: string) => void
}> = Symbol('tabPanels')

export function tabId(group: string, value: string) {
  return `rv-tab-${encodeURIComponent(group)}-${encodeURIComponent(value)}`
}

export function panelId(group: string, value: string) {
  return `rv-panel-${encodeURIComponent(group)}-${encodeURIComponent(value)}`
}
