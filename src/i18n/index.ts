import { createI18n } from 'vue-i18n'

const messages = {
  zh: {
    common: {
      docs: '组件文档',
      components: '组件',
      design: '设计',
      cssGuides: 'CSS 指南',
      language: 'English',
      openMenu: '打开导航',
      closeMenu: '关闭导航',
      gettingStarted: '快速开始',
      overview: '设计概览',
      onThisPage: '本页内容',
      examples: '示例',
      api: 'API 参考',
      props: '属性',
      events: '事件',
      slots: '插槽',
      name: '名称',
      type: '类型',
      default: '默认值',
      description: '说明',
      showCode: '查看代码',
      hideCode: '收起代码',
      copy: '复制',
      copied: '已复制',
      preview: '预览',
      importFrom: '从本地组件库导入',
    },
    nav: {
      designLanguage: '设计语言',
      color: 'Color 色彩',
      theme: 'Theme 主题',
      typography: 'Typography 排版',
      spacing: 'Spacing 空间',
      shadows: 'Shadows 阴影',
      breakpoints: 'Breakpoints 断点',
      visibility: 'Visibility 可见性',
      positioning: 'Positioning 定位',
      button: 'Button 按钮',
      input: 'Input 输入框',
      radio: 'Radio 单选框',
      checkbox: 'Checkbox 复选框',
      switch: 'Switch 开关',
      tabs: 'Tabs 标签页',
    },
  },
  en: {
    common: {
      docs: 'Components',
      components: 'Components',
      design: 'Design',
      cssGuides: 'CSS guides',
      language: '中文',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
      gettingStarted: 'Getting started',
      overview: 'Design overview',
      onThisPage: 'On this page',
      examples: 'Examples',
      api: 'API reference',
      props: 'Props',
      events: 'Events',
      slots: 'Slots',
      name: 'Name',
      type: 'Type',
      default: 'Default',
      description: 'Description',
      showCode: 'Show code',
      hideCode: 'Hide code',
      copy: 'Copy',
      copied: 'Copied',
      preview: 'Preview',
      importFrom: 'Import from the local library',
    },
    nav: {
      designLanguage: 'Design language',
      color: 'Color',
      theme: 'Theme',
      typography: 'Typography',
      spacing: 'Spacing',
      shadows: 'Shadows',
      breakpoints: 'Breakpoints',
      visibility: 'Visibility',
      positioning: 'Positioning',
      button: 'Button',
      input: 'Input',
      radio: 'Radio',
      checkbox: 'Checkbox',
      switch: 'Switch',
      tabs: 'Tabs',
    },
  },
}

const savedLocale = localStorage.getItem('reflection-locale')
const initialLocale = savedLocale === 'en' ? 'en' : 'zh'

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages,
})

export function setLocale(locale: 'zh' | 'en') {
  i18n.global.locale.value = locale
  localStorage.setItem('reflection-locale', locale)
  document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
}

setLocale(initialLocale)
