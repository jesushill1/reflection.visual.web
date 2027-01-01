---
name: vue-coding
description: 在 Reflection Visual Web 项目新增、修改或审查 Vue 3 控件及配套示例、API 文档时使用。按仓库 Template.vue 组织单文件组件，参考 Quasar 交互与 API，使用 Fluent UI 风格和 Tailwind CSS。
---

## 开发控件

1. 读取 [Template.vue](assets/Template.vue) 和 `src/lib/reflection.visual.web/components` 中功能最相近的控件。先检查现有调用和公开类型，再选择要实现的行为。需要对照 API 时查阅 [Quasar 组件目录](https://quasar.dev/components/)。保留项目已有的 prop、事件、插槽和方法，明确记录与参考 API 的差异。
2. 复制模板到 `src/lib/reflection.visual.web/components/Rv<Name>.vue`。保持 template 在前，随后是 TypeScript script setup，保留模板中的分区和顺序。用 `defineOptions` 声明同名组件。Props 区放带类型的 props 和模型，Emits 区列事件，Refs 区放本地状态。先初始化依赖，再计算派生值。公开的方法用 `defineExpose`。跨组件类型放在库内 `types.ts`。
3. 在单文件组件中使用可被 Tailwind 静态扫描的完整类名。变体用枚举到类名的映射。参考 Fluent UI 的清晰层级、细边框和键盘焦点，复用 `primary`、`ink` 色阶和库内 `theme.ts` 的语义色，适用时提供 `dense` 紧凑模式。模板的两个 style 块默认留空。图标可以使用已有的 Bootstrap Icons。对纯装饰图标加 aria-hidden。
4. 优先使用原生交互元素。检查禁用、只读、空值、焦点和键盘行为。带包装层的输入控件要将 name、aria 属性及原生事件传给实际输入元素。让组件独立于站点路由、语言和页面数据。
5. 在库 `public-components.ts` 中按组件名导出公开控件。`index.ts` 复用这份清单完成插件注册和具名导出，内部组件不加入清单。

## 接入网站

- 在 `src/catalog.ts` 添加唯一的 kebab-case key、英文名、中文名及分组，核对 `groups` 的下标。仪表盘、搜索、路由和文档树复用这份目录。
- 新控件在 `src/examples/basic/<Name>Basic.vue` 添加可操作预览。在 `src/examples/variants/<Name>Variants.vue` 增加样式和配置示例，将双语标题加入 `src/examples/titles.ts`。使用库的公共入口导入。示例文件会被直接展示为可复制源码，避免隐式依赖站点状态。检查网格和列表两种预览。
- 新控件在 `src/components/extended-docs.ts` 中添加中英文说明和 API 行。原有通用控件在 `src/components/control-docs.ts` 中维护。事件以 @ 开头（如 `@update:modelValue`），插槽以 # 开头，方法名以括号结尾。复杂示例可按 ButtonView 的方式新增 `src/views/<Name>View.vue`，并在 `src/components/api-content.ts` 的 `ComponentApiKey` 和补充 API 中登记。确保示例的导入和状态声明可复制使用。
- 执行 `npm run build`，用 `npx oxlint src`、`npx eslint src` 检查。打开对应文档和仪表盘验证预览、键盘操作、窄屏布局与中英文切换。涉及双向绑定时同时验证父级修改和控件事件。
