<template>
  <GuidePage
    :title="t('common.gettingStarted')"
    category="Vue 3"
    :description="
      zh
        ? '在 Vue 单文件组件中按需导入控件，或通过插件一次注册全部控件。'
        : 'Import individual components in a Vue SFC or register the library with the plugin.'
    "
  >
    <div class="space-y-6">
      <h2 class="text-xl font-bold">{{ zh ? '准备环境' : 'Setup' }}</h2>
      <p class="leading-7 text-ink-600">
        {{
          zh
            ? '在项目根目录运行 npm install 和 npm run dev。项目使用 Tailwind CSS 4，颜色定义在 src/assets/main.css。入口文件已加载 Bootstrap Icons。'
            : 'Run npm install and npm run dev in the project root. The Tailwind CSS 4 theme lives in src/assets/main.css. Bootstrap Icons is loaded by the app entry.'
        }}
      </p>
      <DemoBlock :title="zh ? '按需导入' : 'Local import'" :code="sample"
        ><RvButton @click="count++">Count · {{ count }}</RvButton></DemoBlock
      >
      <DemoBlock :title="zh ? '全局注册' : 'Global registration'" :code="plugin"
        ><p class="text-sm">
          {{
            zh
              ? '在 app.mount 之前调用 app.use(ReflectionVisual)。'
              : 'Call app.use(ReflectionVisual) before app.mount.'
          }}
        </p></DemoBlock
      >
      <div class="flex flex-wrap gap-5 font-semibold text-primary-700">
        <RouterLink to="/components/button">Button →</RouterLink
        ><RouterLink to="/design/language">{{ t('nav.designLanguage') }} →</RouterLink
        ><RouterLink to="/example">{{ t('common.examples') }} →</RouterLink>
      </div>
    </div></GuidePage
  >
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import GuidePage from '@/components/GuidePage.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import { RvButton } from '@/lib/reflection.visual.web'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const sample = `<template>
  <RvButton @click="count++">Count · {{ count }}</RvButton>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { RvButton } from '@/lib/reflection.visual.web'
const count = ref(0)
<${'/'}script>`
const plugin = `import { createApp } from 'vue'
import App from '@/App.vue'
import { ReflectionVisual } from '@/lib/reflection.visual.web'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/main.css'

createApp(App).use(ReflectionVisual).mount('#app')`

// Stores
const { t, locale } = useI18n()

// Refs
const count = ref(0)

// Functions
//==============================================================================
// Helpers
// Computed
const zh = computed(() => locale.value === 'zh')

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
