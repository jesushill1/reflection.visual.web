import { computed } from 'vue'
import type { RvGaugeProps } from './types'
import { toneStyle } from './theme'

export function useGauge(props: RvGaugeProps) {
  return computed(() => {
    const min = Number.isFinite(props.min) ? props.min! : 0
    const max = Number.isFinite(props.max) && props.max! > min ? props.max! : min + 100
    const clamp = (n: number) => Math.max(min, Math.min(max, n))
    const value = Number.isFinite(props.value) ? clamp(props.value!) : min
    const ratio = (n: number) => (n - min) / (max - min)
    const target = Number.isFinite(props.target) ? ratio(clamp(props.target!)) : undefined
    const text = value + (props.unit ?? '')
    const meter = {
      role: 'meter',
      'aria-label': props.label || 'Gauge',
      'aria-valuemin': min,
      'aria-valuemax': max,
      'aria-valuenow': value,
      'aria-valuetext':
        target === undefined
          ? text
          : text + ', target ' + clamp(props.target!) + (props.unit ?? ''),
    }
    return {
      min,
      max,
      value,
      ratio: ratio(value),
      target,
      meter,
      stroke: toneStyle(props.color ?? 'primary').backgroundColor,
    }
  })
}
