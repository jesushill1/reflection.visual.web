import type { App, Plugin } from 'vue'
import * as components from './public-components'

export * from './public-components'
export * from './theme'
export type * from './types'

export const ReflectionVisual: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) app.component(name, component)
  },
}
