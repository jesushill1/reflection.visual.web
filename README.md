# Reflection Visual

Vue 3、TypeScript 和 Tailwind CSS 4 组件库与中英文文档站。当前提供 50 个控件。交互设计参考 [Quasar](https://quasar.dev/components/) 与 [Fluent 2](https://fluent2.microsoft.design/)，支持的 API 以本站各控件页面为准。

## 开发

采用 Node.js 24.15 或更新的 24.x 版本，使用 npm 安装依赖。

```sh
npm install
npm run dev
```

开发服务器支持 `npm run dev -- --port 7100`。执行 `npm run build` 进行类型检查和生产构建。执行 `npm run lint` 会自动修复可修复的问题，`npm run format` 格式化源码。

## 站点

- `/` 或 `/dashboard` 展示可交互的控件，支持分类、搜索和视图切换。
- `/document` 提供快速开始。文档树收录 `/components/*`、`/design/language` 和 `/styles/*`。
- `/example` 提供任务清单示例。数据随页面重新加载或离开页面而重置。
- 按 Ctrl + K 或 ⌘ + K 搜索，Esc 关闭弹窗。浏览器本地保存显示名称、语言、视图偏好、字体及主题设置。桌面模块侧栏宽 60px，悬停或键盘聚焦时覆盖展开到 212px。
- [调色板](src/components/ColorPalette.vue) 从 `tailwindcss/colors` 读取默认色阶，支持复制 HEX、原始 CSS 值或背景工具类。
- `/styles/theme` 分开配置 Light 和 Dark 的 primary、secondary、positive、negative、warning、info。Light 的 primary 与设置中的主色同步。深色主题可通过 `themeVars(defaults.dark)` 应用到局部容器。
- `/components/icon` 展示图标名、图标按钮和头像用法。表格、列表等控件的 `dense` 属性缩小控件间距。
- `/components/uploader` 的示例仅模拟上传。通过 `uploadFn(files)` 连接应用自己的上传服务。
- `/components/rich-text-editor` 使用 Tiptap 编辑受限的 HTML，DOMPurify 清理导入与导出内容。

## 使用组件

```vue
<template>
  <RvButton @click="open = true">打开</RvButton>
  <RvDialog v-model="open" label="Reflection Visual">
    <RvButton @click="open = false">确定</RvButton>
  </RvDialog>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { RvButton, RvDialog } from '@/lib/reflection.visual.web'
const open = ref(false)
</script>
```

也可通过 `app.use(ReflectionVisual)` 注册全部控件。项目入口加载 Bootstrap Icons 和 `src/assets/main.css` 中的 Tailwind 主题。控件样式在各自的 Vue 单文件内定义。

## 维护

- [组件库入口](src/lib/reflection.visual.web/index.ts) 管理按需导出和插件注册。
- [组件目录](src/catalog.ts) 连接路由、搜索和文档树。
- [控件预览](src/components/ControlPreview.vue) 与 [通用文档数据](src/components/control-docs.ts)、[扩展文档数据](src/components/extended-docs.ts) 提供交互示例及 API 内容。
- [示例目录](src/examples/index.ts) 通过 Vite 加载实际组件和源码。`basic` 是扩展控件的基础示例，`variants` 是所有控件的配置示例，`guides` 是 Tailwind 指南的补充演示。
- [vue-coding 技能](.ai/skills/vue-coding/SKILL.md) 和 [单文件模板](.ai/skills/vue-coding/assets/Template.vue) 说明新增控件的步骤。
