<template>
  <ComponentPage title="Switch" :description="copy.description" import-name="RvSwitch">
    <DocsSections>
      <template #examples>
        <DemoBlock :title="copy.settings" :description="copy.settingsDesc" :code="settingsCode">
          <div class="grid max-w-xl gap-2">
            <RvSwitch
              v-model="settings.notifications"
              :label="copy.notifications"
              :description="copy.notificationsDesc"
            />
            <RvSwitch
              v-model="settings.autosave"
              :label="copy.autosave"
              :description="copy.autosaveDesc"
            />
            <RvSwitch
              v-model="settings.publicProfile"
              :label="copy.public"
              :description="copy.publicDesc"
            />
          </div>
          <p class="mt-5 border-t border-ink-200 pt-4 text-xs text-ink-500" aria-live="polite">
            <span class="font-bold text-primary-700">{{
              Object.values(settings).filter(Boolean).length
            }}</span>
            {{ copy.enabled }}
          </p>
        </DemoBlock>
        <DemoBlock :title="copy.states" :description="copy.statesDesc" :code="statesCode">
          <div class="grid gap-3">
            <RvSwitch
              v-model="managed"
              :label="copy.managed"
              :description="copy.managedDesc"
              disabled
            />
            <RvSwitch v-model="settings.autosave" :label="copy.compact" size="sm" />
          </div>
        </DemoBlock>
      </template>
      <template #api><ApiTable :rows="rows" component="switch" /></template>
    </DocsSections>
  </ComponentPage>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RvSwitch } from '@/lib/reflection.visual.web'
import ComponentPage from '@/components/ComponentPage.vue'
import DemoBlock from '@/components/DemoBlock.vue'
import DocsSections from '@/components/DocsSections.vue'
import ApiTable from '@/components/ApiTable.vue'
import type { ApiRow } from '@/components/api-content'

// Definitions
//==============================================================================
// Props
// Emits
// Constants
const settings = reactive({ notifications: true, autosave: true, publicProfile: false })
const settingsCode = `<RvSwitch
  v-model="settings.notifications"
  label="Desktop notifications"
  description="Show a notification when tasks finish"
/>
<RvSwitch
  v-model="settings.autosave"
  label="Autosave"
  description="Save changes automatically as you edit"
/>`
const statesCode = `<RvSwitch v-model="managed" label="Two-factor authentication" disabled />
<RvSwitch v-model="settings.autosave" label="Compact mode" size="sm" />`

// Stores
const { locale } = useI18n()

// Refs
const managed = ref(true)

// Functions
//==============================================================================
// Helpers
// Computed
const copy = computed(() =>
  locale.value === 'zh'
    ? {
        description: '开关用于立即生效的二元设置。它表达当前状态，而不是需要额外提交的表单选择。',
        settings: '设置列表',
        settingsDesc: '使用标签与说明完整表达设置含义，点击轨道或文字均可切换。',
        notifications: '桌面通知',
        notificationsDesc: '在任务完成或需要关注时显示通知',
        autosave: '自动保存',
        autosaveDesc: '编辑内容更改后自动保存',
        public: '公开个人资料',
        publicDesc: '允许工作区外的人员查看你的资料',
        enabled: '项设置已开启',
        states: '尺寸与禁用状态',
        statesDesc: '小尺寸适用于紧凑工具栏；组织托管的设置可保持禁用。',
        managed: '双重验证',
        managedDesc: '由组织安全策略强制启用',
        compact: '紧凑模式',
      }
    : {
        description:
          'Switches toggle binary settings that take effect immediately. They communicate current state rather than a form choice requiring submission.',
        settings: 'Settings list',
        settingsDesc:
          'Labels and descriptions explain each setting. Both the track and text are clickable.',
        notifications: 'Desktop notifications',
        notificationsDesc: 'Show a notification when tasks finish or need attention',
        autosave: 'Autosave',
        autosaveDesc: 'Save changes automatically as you edit',
        public: 'Public profile',
        publicDesc: 'Allow people outside the workspace to view your profile',
        enabled: 'settings enabled',
        states: 'Sizes and disabled state',
        statesDesc:
          'Small switches fit compact toolbars. Organization-managed settings can remain disabled.',
        managed: 'Two-factor authentication',
        managedDesc: 'Enforced by your organization security policy',
        compact: 'Compact mode',
      },
)
const rows = computed<ApiRow[]>(() =>
  locale.value === 'zh'
    ? [
        {
          name: 'modelValue',
          type: 'boolean',
          default: 'false',
          description: '开关状态，支持 v-model。',
        },
        { name: 'label', type: 'string', default: '—', description: '设置的主要可见标签。' },
        {
          name: 'description',
          type: 'string',
          default: '—',
          description: '解释设置影响的补充说明。',
        },
        { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '设置轨道与滑块尺寸。' },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: '禁用开关，同时保留当前状态。',
        },
      ]
    : [
        {
          name: 'modelValue',
          type: 'boolean',
          default: 'false',
          description: 'Switch state with v-model support.',
        },
        {
          name: 'label',
          type: 'string',
          default: '—',
          description: 'The primary visible setting label.',
        },
        {
          name: 'description',
          type: 'string',
          default: '—',
          description: 'Supplemental text explaining the setting impact.',
        },
        {
          name: 'size',
          type: "'sm' | 'md'",
          default: "'md'",
          description: 'Sets track and thumb dimensions.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables the switch while retaining its state.',
        },
      ],
)

// Methods
// Event Handlers

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
