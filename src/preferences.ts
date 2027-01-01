import { ref, reactive, watch, watchEffect } from 'vue'
import { defaults, themeVars, tones } from '@/lib/reflection.visual.web/theme'
export const listMode = ref(localStorage.getItem('rv-list') === 'true')
watch(listMode, (value) => localStorage.setItem('rv-list', String(value)))
const nativeFont = 'Native Font Stack'
export const fonts = {
  [nativeFont]: 'var(--rv-font-native)',
  Manrope: "'Manrope Variable', 'Noto Sans SC Variable', sans-serif",
  Lato: "'Lato', 'Noto Sans SC Variable', sans-serif",
  'Segoe UI': "'Segoe UI','Microsoft YaHei',sans-serif",
  'Noto Sans SC': "'Noto Sans SC Variable',sans-serif",
  'Microsoft YaHei': "'Microsoft YaHei',sans-serif",
  Consolas: 'Consolas, monospace',
}
export function fontOptions(zh: boolean) {
  return Object.keys(fonts).map((value) => ({
    value,
    label: zh && value === nativeFont ? '系统原生无衬线' : value,
  }))
}
const base = () => ({
  size: 16,
  font: nativeFont as keyof typeof fonts,
  light: { ...defaults.light },
  dark: { ...defaults.dark },
})
export const appearance = reactive(base())
try {
  const saved = JSON.parse(localStorage.getItem('rv-appearance') || '{}')
  // The old default was persisted even when the user never opened Settings.
  const legacyDefault = saved.fontVersion == null && saved.font === 'Manrope'
  if (!legacyDefault && Object.hasOwn(fonts, saved.font)) appearance.font = saved.font
  if (Number.isInteger(saved.size) && saved.size >= 12 && saved.size <= 22)
    appearance.size = saved.size
  for (const mode of ['light', 'dark'] as const)
    for (const tone of tones) {
      const color = saved[mode]?.[tone]
      if (/^#[0-9a-f]{6}$/i.test(color)) appearance[mode][tone] = color
    }
} catch {
  /* Invalid preferences use the defaults. */
}
export function resetAppearance() {
  Object.assign(appearance, base())
}
watchEffect(() => {
  const root = document.documentElement.style
  root.fontSize = appearance.size + 'px'
  root.setProperty('--font-sans', fonts[appearance.font])
  root.fontFamily = fonts[appearance.font]
  for (const [key, value] of Object.entries(themeVars(appearance.light)))
    root.setProperty(key, value)
  localStorage.setItem('rv-appearance', JSON.stringify({ ...appearance, fontVersion: 1 }))
})
