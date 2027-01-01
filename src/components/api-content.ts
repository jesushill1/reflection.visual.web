export interface ApiRow {
  name: string
  type: string
  default?: string
  description: string
}

export type ComponentApiKey = 'button' | 'input' | 'radio' | 'checkbox' | 'switch' | 'tabs'

export function getSupplementalApi(component: ComponentApiKey, locale: string) {
  const zh = locale === 'zh'
  const modelEvent = (type: string): ApiRow => ({
    name: '@update:modelValue',
    type,
    default: 'v-model',
    description: zh
      ? '值变化时发出，用于同步 modelValue。'
      : 'Emitted when the value changes to synchronize modelValue.',
  })
  const defaultSlot = (descriptionZh: string, descriptionEn: string, defaults = '—'): ApiRow => ({
    name: '#default',
    type: 'Slot',
    default: defaults,
    description: zh ? descriptionZh : descriptionEn,
  })

  const definitions: Record<
    ComponentApiKey,
    { cssClass: string; events: ApiRow[]; slots: ApiRow[] }
  > = {
    button: {
      cssClass: 'rv-btn',
      events: [
        {
          name: '@click',
          type: 'MouseEvent',
          default: 'Native',
          description: zh
            ? '点击或激活按钮时触发；loading 和 disabled 状态不会触发。'
            : 'Triggered on click or activation; not emitted while loading or disabled.',
        },
      ],
      slots: [
        defaultSlot('按钮文字或自定义内容。', 'Button text or custom content.'),
        {
          name: '#leading',
          type: 'Slot',
          default: '—',
          description: zh ? '标签前的图标或内容。' : 'Icon or content before the label.',
        },
        {
          name: '#trailing',
          type: 'Slot',
          default: '—',
          description: zh ? '标签后的图标或内容。' : 'Icon or content after the label.',
        },
      ],
    },
    input: {
      cssClass: 'rv-field',
      events: [
        modelEvent('string'),
        {
          name: '@clear',
          type: 'void',
          default: '—',
          description: zh
            ? '点击清空按钮后触发，输入框保留焦点。'
            : 'Emitted after clearing; the input retains focus.',
        },
      ],
      slots: [
        {
          name: '#prefix',
          type: 'Slot',
          default: '—',
          description: zh
            ? '输入框内部的前缀图标或内容。'
            : 'Prefix icon or content inside the field.',
        },
        {
          name: '#suffix',
          type: 'Slot',
          default: '—',
          description: zh
            ? '输入框内部的后缀图标或内容。'
            : 'Suffix icon or content inside the field.',
        },
      ],
    },
    radio: {
      cssClass: 'rv-radio',
      events: [modelEvent('string | number | boolean')],
      slots: [defaultSlot('自定义单选项标签。', 'Custom radio option label.')],
    },
    checkbox: {
      cssClass: 'rv-checkbox',
      events: [modelEvent('boolean')],
      slots: [defaultSlot('自定义复选项标签。', 'Custom checkbox option label.')],
    },
    switch: {
      cssClass: 'rv-switch',
      events: [modelEvent('boolean')],
      slots: [defaultSlot('自定义开关标签。', 'Custom switch label.')],
    },
    tabs: {
      cssClass: 'rv-tabs',
      events: [
        modelEvent('string'),
        {
          name: '@change',
          type: 'string',
          default: 'value',
          description: zh
            ? '用户激活标签时触发，重复选择当前标签也会触发。'
            : 'Emitted on user activation, including reselecting the active tab.',
        },
      ],
      slots: [
        defaultSlot(
          '内嵌面板，可直接放置其它控件。使用独立 RvTabPanels 时请省略。',
          'Inline panel with custom controls. Omit when using separate RvTabPanels.',
          '{ value, item }',
        ),
        {
          name: '#start',
          type: 'Slot',
          description: zh ? '固定在标签列表之前。' : 'Fixed before the tab list.',
        },
        {
          name: '#end',
          type: 'Slot',
          description: zh ? '固定在标签列表和下拉按钮之后。' : 'Fixed after the list and dropdown.',
        },
      ],
    },
  }
  return definitions[component]
}
