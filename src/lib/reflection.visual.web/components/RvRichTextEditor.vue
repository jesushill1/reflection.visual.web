<template>
  <div
    ref="root"
    class="flex w-full min-w-0 flex-col overflow-hidden rounded-lg border border-ink-300 bg-white text-ink-800 focus-within:border-primary-500 fullscreen:rounded-none"
    @fullscreenchange="fullscreen = !!root?.matches(':fullscreen')"
  >
    <RvToolbar
      v-if="editor && !readonly && groups.length"
      :dense="dense"
      :label="label"
      class="shrink-0 gap-1! border-b border-ink-200 bg-ink-50 px-2! text-sm"
      :class="fullscreen ? 'max-h-[40dvh] overflow-auto' : ''"
    >
      <div
        v-for="(group, i) in groups"
        :key="i"
        class="flex max-w-full flex-wrap items-center gap-0.5 border-ink-300 pr-1 not-last:border-r"
      >
        <template v-for="tool in group" :key="tool">
          <select
            v-if="isMenu(tool)"
            :aria-label="tools[tool][0]"
            :title="tools[tool][0]"
            class="h-8 max-w-32 cursor-pointer rounded bg-transparent px-1 text-xs font-semibold hover:bg-ink-200 focus-visible:outline-primary-500"
            :value="menuValue(tool)"
            @change="choose(tool, $event)"
          >
            <option v-for="option in menus[tool]" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
          <RvColor
            v-else-if="tool === 'color' || tool === 'backgroundColor'"
            :label="tools[tool][0]"
            dense
            hide-value
            :palette="palette"
            class="[&>button]:border-transparent [&>button]:bg-transparent [&>button]:hover:bg-ink-200"
            :model-value="colors[tool]"
            @update:model-value="applyColor(tool, $event)"
            @change="applyColor(tool, $event)"
          >
            <template #trigger="{ color }">
              <span
                class="grid w-5 place-items-center border-b-[3px] text-sm"
                :style="{ borderColor: color }"
                ><i aria-hidden="true" :class="['bi', 'bi-' + tools[tool][1]]"
              /></span>
            </template>
          </RvColor>
          <button
            v-else
            type="button"
            :title="tools[tool][0]"
            :aria-label="tools[tool][0]"
            :aria-pressed="pressed(tool)"
            :disabled="disabled(tool)"
            class="grid cursor-pointer place-items-center rounded hover:bg-ink-200 focus-visible:outline-primary-500 disabled:cursor-default disabled:opacity-40 aria-pressed:bg-primary-100 aria-pressed:text-primary-700"
            :class="dense ? 'size-6' : 'size-8'"
            @mousedown.prevent
            @click="run(tool)"
          >
            <i :class="['bi', 'bi-' + tools[tool][1]]" aria-hidden="true" />
          </button>
        </template>
      </div>
    </RvToolbar>
    <div
      role="group"
      aria-label="Link"
      v-if="editingLink && !readonly"
      class="flex flex-wrap items-center gap-2 border-b border-ink-200 p-2 text-xs"
      @keydown.esc.prevent.stop="closeLink"
    >
      <input
        ref="urlInput"
        @keydown.enter.prevent="saveLink"
        v-model.trim="url"
        aria-label="URL"
        placeholder="https://"
        class="h-8 min-w-24 flex-1 rounded border border-ink-300 px-2"
      />
      <button
        type="button"
        @click="saveLink"
        class="rounded bg-primary-600 px-3 py-1 text-white disabled:opacity-50"
        :disabled="!validLink(url)"
      >
        Apply
      </button>
      <button v-if="editor?.isActive('link')" type="button" @click="unlink">Remove link</button>
      <button type="button" @click="closeLink">Cancel</button>
    </div>
    <textarea
      v-if="source"
      ref="code"
      v-model="draft"
      :aria-label="label + ' HTML'"
      spellcheck="false"
      class="min-h-36 w-full flex-1 bg-ink-900 p-4 font-mono text-sm text-ink-100 outline-none"
      :class="fullscreen ? 'resize-none' : ''"
    />
    <EditorContent
      v-show="!source"
      :editor="editor"
      class="min-h-0 flex-1 overflow-auto text-sm [&_.tiptap]:h-full [&_.tiptap]:outline-none [&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-6 [&_ul]:pl-6 [&_h1]:text-2xl [&_h2]:text-xl [&_h3]:text-lg [&_:is(h1,h2,h3)]:font-bold [&_p]:my-1 [&_a]:text-primary-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-ink-300 [&_blockquote]:pl-4 [&_hr]:my-3 [&_hr]:border-ink-300 [&_pre]:whitespace-pre-wrap [&_pre]:bg-ink-100 [&_pre]:p-2"
      :class="
        dense ? '[&_.tiptap]:min-h-14 [&_.tiptap]:p-2' : '[&_.tiptap]:min-h-36 [&_.tiptap]:p-4'
      "
    />
  </div>
</template>
<script setup lang="ts">
// Included Modules
//==============================================================================
import { watch, computed, nextTick, ref } from 'vue'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyleKit } from '@tiptap/extension-text-style'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import RvToolbar from './RvToolbar.vue'
import RvColor from './RvColor.vue'
import type { RvEditorTool, RvEditorToolbar } from '../types'
import {
  toolbar as full,
  compact,
  tools,
  menus,
  validLink,
  clean,
  indentation,
  indent,
  printDocument,
} from '../editor'
import { toHex } from '../color'

// Definitions
//==============================================================================
// Props
defineOptions({ name: 'RvRichTextEditor' })
const props = withDefaults(
  defineProps<{
    label?: string
    dense?: boolean
    readonly?: boolean
    toolbar?: RvEditorToolbar
    palette?: readonly string[]
  }>(),
  {
    label: 'Editor',
  },
)
const model = defineModel<string>({ default: '' })

// Emits
// Constants
type Menu = keyof typeof menus
type ColorTool = 'color' | 'backgroundColor'
// Stores
// Refs
const root = ref<HTMLElement>()
const fullscreen = ref(false)
const source = ref(false)
const code = ref<HTMLTextAreaElement>()
const draft = ref('')
const editingLink = ref(false)
const url = ref('')
const urlInput = ref<HTMLInputElement>()
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      link: { openOnClick: false, autolink: false, isAllowedUri: validLink },
      heading: { levels: [1, 2, 3] },
    }),
    TextStyleKit.configure({ lineHeight: false }),
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    Subscript,
    Superscript,
    indentation,
  ],
  content: clean(model.value),
  editable: !props.readonly,
  editorProps: {
    attributes: {
      'aria-label': props.label,
      role: 'textbox',
      'aria-multiline': 'true',
      'aria-readonly': String(props.readonly),
    },
    transformPastedHTML: clean,
  },
  onUpdate: ({ editor }) => {
    model.value = clean(editor.getHTML())
  },
})

// Functions
//==============================================================================
// Helpers
function isMenu(tool: RvEditorTool): tool is Menu {
  return tool in menus
}
function menuValue(tool: Menu) {
  const ed = editor.value!
  const values = menus[tool]
  if (tool === 'heading') return values[ed.getAttributes('heading').level || 0]
  if (tool === 'align')
    return values.find((v) => ed.isActive({ textAlign: v.toLowerCase() })) ?? values[0]
  return String(ed.getAttributes('textStyle')[tool] || values[0]).replace(/["']/g, '')
}
function pressed(tool: RvEditorTool) {
  if (tool === 'html') return source.value
  if (tool === 'fullscreen') return fullscreen.value
  if (['clear', 'undo', 'redo', 'print', 'indent', 'outdent', 'horizontalRule'].includes(tool))
    return undefined
  return editor.value?.isActive(tool)
}
function disabled(tool: RvEditorTool) {
  if (tool === 'undo') return !editor.value?.can().undo()
  if (tool === 'redo') return !editor.value?.can().redo()
  if (tool === 'fullscreen') return !document.fullscreenEnabled
  return false
}
// Computed
const groups = computed(() => {
  const config = props.toolbar ?? (props.dense ? compact : full)
  const result: RvEditorTool[][] = []
  let row: RvEditorTool[] = []
  for (const item of config) {
    if (typeof item === 'string') row.push(item)
    else {
      if (row.length) result.push(row)
      result.push([...item])
      row = []
    }
  }
  if (row.length) result.push(row)
  return result
    .map((group) => group.filter((t) => !source.value || t === 'html' || t === 'fullscreen'))
    .filter((g) => g.length)
})
const colors = computed(() => {
  const style = editor.value?.getAttributes('textStyle')
  return {
    color: toHex(style?.color || '') || '#202c41',
    backgroundColor: toHex(style?.backgroundColor || '') || '#ffff66',
  }
})
// Methods
function focus() {
  if (source.value) code.value?.focus()
  else editor.value?.commands.focus()
}
function clear() {
  if (props.readonly) return
  draft.value = ''
  editor.value?.commands.clearContent()
}
function toggleHtml() {
  const ed = editor.value
  if (!ed) return
  editingLink.value = false
  if (source.value) {
    const sanitized = clean(draft.value)
    if (sanitized !== clean(ed.getHTML())) ed.commands.setContent(sanitized, { emitUpdate: false })
    model.value = clean(ed.getHTML())
  } else draft.value = clean(ed.getHTML())
  source.value = !source.value
  nextTick(focus)
}
defineExpose({ focus, clear })

// Event Handlers
function applyColor(tool: ColorTool, value: string) {
  const ed = editor.value!
  // A click on the default swatch commits even when the picker value is unchanged.
  if (ed.isActive('textStyle', { [tool]: value })) return
  if (tool === 'color') ed.commands.setColor(value)
  else ed.commands.setBackgroundColor(value)
}
function choose(tool: Menu, event: Event) {
  const { value, selectedIndex } = event.target as HTMLSelectElement
  const chain = editor.value!.chain().focus()
  switch (tool) {
    case 'heading':
      return selectedIndex
        ? chain.setHeading({ level: selectedIndex as 1 | 2 | 3 }).run()
        : chain.setParagraph().run()
    case 'align':
      return chain.setTextAlign(value.toLowerCase()).run()
    case 'fontSize':
      return selectedIndex ? chain.setFontSize(value).run() : chain.unsetFontSize().run()
    case 'fontFamily':
      return selectedIndex ? chain.setFontFamily(value).run() : chain.unsetFontFamily().run()
  }
}
function closeLink() {
  editingLink.value = false
  focus()
}
function unlink() {
  editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
  editingLink.value = false
}
function saveLink() {
  if (!validLink(url.value)) return
  const ed = editor.value!
  const chain = ed.chain().focus().extendMarkRange('link')
  if (ed.state.selection.empty && !ed.isActive('link')) {
    chain
      .insertContent({
        type: 'text',
        text: url.value,
        marks: [{ type: 'link', attrs: { href: url.value } }],
      })
      .run()
  } else chain.setLink({ href: url.value }).run()
  editingLink.value = false
}
function run(tool: RvEditorTool) {
  const ed = editor.value!
  const chain = () => ed.chain().focus()
  switch (tool) {
    case 'bold':
      return chain().toggleBold().run()
    case 'italic':
      return chain().toggleItalic().run()
    case 'underline':
      return chain().toggleUnderline().run()
    case 'strike':
      return chain().toggleStrike().run()
    case 'subscript':
      return chain().unsetSuperscript().toggleSubscript().run()
    case 'superscript':
      return chain().unsetSubscript().toggleSuperscript().run()
    case 'bulletList':
      return chain().toggleBulletList().run()
    case 'orderedList':
      return chain().toggleOrderedList().run()
    case 'blockquote':
      return chain().toggleBlockquote().run()
    case 'horizontalRule':
      return chain().setHorizontalRule().run()
    case 'link':
      url.value = ed.getAttributes('link').href ?? ''
      editingLink.value = !editingLink.value
      return nextTick(() => urlInput.value?.focus())
    case 'indent':
    case 'outdent':
      return indent(ed, tool === 'indent')
    case 'clear':
      return chain()
        .unsetAllMarks()
        .clearNodes()
        .resetAttributes('paragraph', ['indent', 'textAlign'])
        .run()
    case 'undo':
      return chain().undo().run()
    case 'redo':
      return chain().redo().run()
    case 'print':
      return printDocument(ed.getHTML())
    case 'fullscreen':
      return fullscreen.value ? document.exitFullscreen() : root.value?.requestFullscreen()
    case 'html':
      return toggleHtml()
  }
}

// Lifecycle Hooks
//==============================================================================

// Watchers
//==============================================================================
watch(model, (v) => {
  if (editor.value && v !== clean(editor.value.getHTML())) {
    const html = clean(v)
    editor.value.commands.setContent(html, { emitUpdate: false })
    if (source.value) draft.value = html
  }
})
watch(
  () => props.readonly,
  (value) => {
    if (value) {
      if (source.value) toggleHtml()
      editingLink.value = false
    }
    editor.value?.setEditable(!value, false)
    editor.value?.view.dom.setAttribute('aria-readonly', String(value))
  },
)
watch(groups, (rows) => {
  if (source.value && !rows.flat().includes('html')) toggleHtml()
  if (!rows.flat().includes('link')) editingLink.value = false
})
</script>
<style lang="css"></style>
<style lang="css" scoped></style>
