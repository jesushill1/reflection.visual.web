// Ten hues at four tints, full strength and four shades, followed by grays.
const hues = [
  'ff0000',
  'ff8000',
  'ffff00',
  '00ff00',
  '00ff80',
  '00ffff',
  '0080ff',
  '0000ff',
  '8000ff',
  'ff00ff',
]
const hex = (channel: number) => Math.round(channel).toString(16).padStart(2, '0')

export function channels(rgb: string) {
  return [1, 3, 5].map((i) => parseInt(rgb.slice(i, i + 2), 16))
}

// Hue is in degrees. Saturation and brightness use the unit interval.
export function toHsv(rgb: string, previousHue = 0) {
  const [r = 0, g = 0, b = 0] = channels(rgb)
  const max = Math.max(r, g, b)
  const delta = max - Math.min(r, g, b)
  if (!delta) return { h: previousHue, s: 0, v: max / 255 }
  const sector = max === r ? (g - b) / delta : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4
  return { h: (sector * 60 + 360) % 360, s: delta / max, v: max / 255 }
}

export function fromHsv({ h, s, v }: ReturnType<typeof toHsv>) {
  const channel = (offset: number) => {
    const k = (offset + h / 60) % 6
    return hex(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))))
  }
  return '#' + channel(5) + channel(3) + channel(1)
}
export const defaultPalette = [
  ...[0.8, 0.6, 0.4, 0.2, 0, -0.1, -0.2, -0.35, -0.65].flatMap((tint) =>
    hues.map(
      (rgb) =>
        '#' +
        rgb.replace(/../g, (pair) =>
          hex(parseInt(pair, 16) * (1 - Math.abs(tint)) + Math.max(0, tint) * 255),
        ),
    ),
  ),
  ...Array.from({ length: 10 }, (_, i) => '#' + hex(255 * (1 - i / 9)).repeat(3)),
]

export function toHex(value: string) {
  if (/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(value)) return value.toLowerCase()
  if (/^#[a-f\d]{3,4}$/i.test(value)) return value.toLowerCase().replace(/[a-f\d]/g, '$&$&')
  // Browser serialization of the editor's inline colors.
  const rgb = value.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/i)
  if (!rgb) return ''
  return (
    '#' +
    rgb
      .slice(1, 4)
      .map((n) => hex(Number(n)))
      .join('') +
    (rgb[4] ? hex(Number(rgb[4]) * 255) : '')
  )
}
