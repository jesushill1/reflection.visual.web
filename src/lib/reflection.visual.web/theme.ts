export const tones = ['primary', 'secondary', 'positive', 'negative', 'warning', 'info'] as const
export type RvTone = (typeof tones)[number]
export const defaults: Record<'light' | 'dark', Record<RvTone, string>> = {
  light: {
    primary: '#096edb',
    secondary: '#6954bd',
    positive: '#087849',
    negative: '#c42b32',
    warning: '#a25700',
    info: '#006e92',
  },
  dark: {
    primary: '#82bbff',
    secondary: '#c5b4ff',
    positive: '#64dfae',
    negative: '#ff929c',
    warning: '#ffca73',
    info: '#65d9ff',
  },
}
export function foreground(color: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.179 ? '#000000' : '#ffffff'
}
export function themeVars(palette: Record<RvTone, string>) {
  const vars: Record<string, string> = {}
  for (const name of tones) {
    vars['--color-' + name] = palette[name]
    vars['--on-' + name] = foreground(palette[name])
  }
  for (const [shade, amount] of [
    [50, 7],
    [100, 14],
    [200, 28],
    [500, 85],
    [600, 100],
    [700, 82],
  ] as const) {
    vars['--color-primary-' + shade] =
      'color-mix(in srgb, ' +
      palette.primary +
      ' ' +
      amount +
      '%, ' +
      (shade === 700 ? 'black' : 'white') +
      ')'
  }
  return vars
}
export function toneStyle(name: RvTone, soft = false) {
  const color = 'var(--color-' + name + ', ' + defaults.light[name] + ')'
  return soft
    ? { backgroundColor: 'color-mix(in srgb, ' + color + ' 12%, transparent)', color }
    : { backgroundColor: color, color: 'var(--on-' + name + ', white)' }
}
