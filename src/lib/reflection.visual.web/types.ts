import type { RouteLocationRaw } from 'vue-router'
import type { RvTone } from './theme'

export interface RvDateTimeProps {
  min?: string
  max?: string
  step?: number
  label?: string
  dense?: boolean
  disable?: boolean
  readonly?: boolean
}

export interface RvSignalProps {
  signal: string
  value?: number | string | null
  unit?: string
  dense?: boolean
}

export interface RvGaugeProps {
  value?: number
  min?: number
  max?: number
  label?: string
  unit?: string
  color?: RvTone
  dense?: boolean
  target?: number
}

export type RvSize = 'sm' | 'md' | 'lg'
export type RvRibbonMode = 'classic' | 'simplified' | 'collapsed'
export type RvRibbonOverflow = 'auto' | 'always' | 'never'
export type RvRibbonLabels = Record<RvRibbonMode | 'mode' | 'more' | 'tabs', string>
export type RvButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

export type RvEditorTool =
  | 'align'
  | 'heading'
  | 'fontFamily'
  | 'fontSize'
  | 'color'
  | 'backgroundColor'
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strike'
  | 'subscript'
  | 'superscript'
  | 'horizontalRule'
  | 'link'
  | 'blockquote'
  | 'orderedList'
  | 'bulletList'
  | 'indent'
  | 'outdent'
  | 'clear'
  | 'undo'
  | 'redo'
  | 'print'
  | 'fullscreen'
  | 'html'

export type RvEditorToolbar = readonly (RvEditorTool | readonly RvEditorTool[])[]

interface RvLabeledItem {
  value: string
  label: string
  icon?: string
  badge?: string | number
  disabled?: boolean
}

export interface RvTabItem extends RvLabeledItem {
  content?: string
}

export interface RvTreeNode {
  id: string
  label: string
  icon?: string
  disabled?: boolean
  children?: RvTreeNode[]
}
export interface RvNavItem extends RvLabeledItem {
  to?: RouteLocationRaw
  href?: string
}
export interface RvMenuItem extends Omit<RvLabeledItem, 'badge'> {
  avatar?: string
  caption?: string
  separator?: boolean
}

export interface RvRelationNode {
  id: string
  label: string
  caption?: string
  disabled?: boolean
}
