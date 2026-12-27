import { defineComponent, h } from 'vue'

function bootstrapIcon(name: string, icon: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { attrs }) {
      return () =>
        h('i', {
          ...attrs,
          class: [
            'rv-icon inline-flex shrink-0 items-center justify-center align-middle leading-none',
            'bi',
            icon,
            attrs.class,
          ],
          'aria-hidden': attrs['aria-label'] ? undefined : 'true',
        })
    },
  })
}

export const Accessibility = bootstrapIcon('AccessibilityIcon', 'bi-universal-access')
export const ArrowRight = bootstrapIcon('ArrowRightIcon', 'bi-arrow-right')
export const Braces = bootstrapIcon('BracesIcon', 'bi-braces')
export const Check = bootstrapIcon('CheckIcon', 'bi-check-lg')
export const CheckSquare = bootstrapIcon('CheckSquareIcon', 'bi-check2-square')
export const ChevronDown = bootstrapIcon('ChevronDownIcon', 'bi-chevron-down')
export const CircleAlert = bootstrapIcon('CircleAlertIcon', 'bi-exclamation-circle')
export const CircleDot = bootstrapIcon('CircleDotIcon', 'bi-record-circle')
export const Code2 = bootstrapIcon('CodeIcon', 'bi-code-slash')
export const Copy = bootstrapIcon('CopyIcon', 'bi-copy')
export const Languages = bootstrapIcon('LanguagesIcon', 'bi-translate')
export const Layers3 = bootstrapIcon('LayersIcon', 'bi-layers')
export const LoaderCircle = bootstrapIcon('LoaderIcon', 'bi-arrow-repeat animate-spin')
export const Menu = bootstrapIcon('MenuIcon', 'bi-list')
export const Minus = bootstrapIcon('MinusIcon', 'bi-dash-lg')
export const MousePointerClick = bootstrapIcon('MousePointerIcon', 'bi-cursor')
export const PanelsTopLeft = bootstrapIcon('PanelsIcon', 'bi-window-split')
export const Plus = bootstrapIcon('PlusIcon', 'bi-plus-lg')
export const Search = bootstrapIcon('SearchIcon', 'bi-search')
export const TextCursorInput = bootstrapIcon('TextCursorInputIcon', 'bi-input-cursor-text')
export const ToggleLeft = bootstrapIcon('ToggleLeftIcon', 'bi-toggle-off')
export const Trash2 = bootstrapIcon('TrashIcon', 'bi-trash3')
export const X = bootstrapIcon('XIcon', 'bi-x-lg')
export const Palette = bootstrapIcon('PaletteIcon', 'bi-palette')
export const Typography = bootstrapIcon('TypographyIcon', 'bi-fonts')
export const Spacing = bootstrapIcon('SpacingIcon', 'bi-arrows-expand')
export const Shadows = bootstrapIcon('ShadowsIcon', 'bi-box')
export const Breakpoints = bootstrapIcon('BreakpointsIcon', 'bi-aspect-ratio')
export const Visibility = bootstrapIcon('VisibilityIcon', 'bi-eye')
export const Positioning = bootstrapIcon('PositioningIcon', 'bi-bounding-box')
export const Theme = bootstrapIcon('ThemeIcon', 'bi-circle-half')
export const Design = bootstrapIcon('DesignIcon', 'bi-grid')
