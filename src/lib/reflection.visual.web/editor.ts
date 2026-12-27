import { Extension, type Editor } from '@tiptap/vue-3'
import DOMPurify from 'dompurify'
import type { RvEditorTool, RvEditorToolbar } from './types'

export const toolbar: RvEditorToolbar = [
  ['align', 'heading', 'fontFamily', 'fontSize'],
  ['bold', 'italic', 'underline', 'strike', 'subscript', 'superscript'],
  ['color', 'backgroundColor', 'clear'],
  ['blockquote', 'bulletList', 'orderedList', 'outdent', 'indent'],
  ['horizontalRule', 'link'],
  ['undo', 'redo'],
  ['print', 'fullscreen', 'html'],
]
export const compact: RvEditorToolbar = ['bold', 'italic', 'underline', 'bulletList', 'html']

export const tools: Record<RvEditorTool, [string, string]> = {
  bold: ['Bold', 'type-bold'],
  italic: ['Italic', 'type-italic'],
  underline: ['Underline', 'type-underline'],
  strike: ['Strikethrough', 'type-strikethrough'],
  subscript: ['Subscript', 'subscript'],
  superscript: ['Superscript', 'superscript'],
  bulletList: ['Bullet list', 'list-ul'],
  orderedList: ['Numbered list', 'list-ol'],
  heading: ['Formatting', 'paragraph'],
  align: ['Alignment', 'text-left'],
  fontSize: ['Font size', 'fonts'],
  fontFamily: ['Font family', 'type'],
  color: ['Text color', 'type'],
  backgroundColor: ['Highlight color', 'highlighter'],
  clear: ['Clear formatting', 'eraser'],
  blockquote: ['Blockquote', 'blockquote-left'],
  indent: ['Indent', 'indent'],
  outdent: ['Outdent', 'unindent'],
  link: ['Link', 'link-45deg'],
  horizontalRule: ['Horizontal rule', 'dash-lg'],
  undo: ['Undo', 'arrow-counterclockwise'],
  redo: ['Redo', 'arrow-clockwise'],
  print: ['Print', 'printer'],
  fullscreen: ['Fullscreen', 'arrows-fullscreen'],
  html: ['HTML', 'code-slash'],
}
const fonts = ['Arial', 'Georgia', 'Verdana', 'Consolas', 'Times New Roman', 'Microsoft YaHei']
export const menus = {
  heading: ['Paragraph', 'Heading 1', 'Heading 2', 'Heading 3'],
  align: ['Left', 'Center', 'Right', 'Justify'],
  fontSize: ['Font size', ...[10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64].map((n) => n + 'px')],
  fontFamily: ['Default font', ...fonts],
}

export const validLink = (url: string) => /^(https?:\/\/|mailto:|tel:|\/|#|\.\.?\/)\S+$/i.test(url)

// Only keep styles that the editor can represent. DOMPurify alone allows arbitrary CSS.
export function clean(html: string) {
  const body = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p',
      'strong',
      'b',
      'i',
      'em',
      'u',
      's',
      'strike',
      'h1',
      'h2',
      'h3',
      'ul',
      'ol',
      'li',
      'br',
      'code',
      'pre',
      'blockquote',
      'hr',
      'a',
      'span',
      'sub',
      'sup',
    ],
    ALLOWED_ATTR: ['href', 'style', 'start'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM: true,
  })
  if (!body) return ''
  for (const link of body.querySelectorAll('[href]')) {
    if (link.tagName !== 'A' || !validLink(link.getAttribute('href')!)) link.removeAttribute('href')
  }
  for (const element of body.querySelectorAll<HTMLElement>('[style]')) {
    const { color, backgroundColor, fontFamily, fontSize, textAlign, marginLeft } = element.style
    element.removeAttribute('style')
    const style = element.style
    if (element.tagName === 'SPAN') {
      if (/^(rgba?\([\d. ,]+\)|[a-z]+)$/i.test(color)) style.color = color
      if (/^(rgba?\([\d. ,]+\)|[a-z]+)$/i.test(backgroundColor))
        style.backgroundColor = backgroundColor
      if (fonts.includes(fontFamily.replace(/["']/g, ''))) style.fontFamily = fontFamily
      if (menus.fontSize.includes(fontSize)) style.fontSize = fontSize
    } else if (/^(P|H[1-3])$/.test(element.tagName)) {
      if (/^(left|center|right|justify)$/.test(textAlign)) style.textAlign = textAlign
      if (/^(2|4|6|8|10|12)em$/.test(marginLeft)) style.marginLeft = marginLeft
    }
  }
  return body.innerHTML
}

export const indentation = Extension.create({
  name: 'indentation',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          indent: {
            default: 0,
            parseHTML: (node) => parseInt(node.style.marginLeft) / 2 || 0,
            renderHTML: (attrs) =>
              attrs.indent ? { style: 'margin-left: ' + attrs.indent * 2 + 'em' } : {},
          },
        },
      },
    ]
  },
})

export function indent(editor: Editor, increase: boolean) {
  const chain = editor.chain().focus()
  if (editor.isActive('listItem')) {
    return increase ? chain.sinkListItem('listItem').run() : chain.liftListItem('listItem').run()
  }
  return chain
    .command(({ tr, state }) => {
      const { from, to } = state.selection
      state.doc.nodesBetween(from, to, (node, pos) => {
        if (!['paragraph', 'heading'].includes(node.type.name)) return
        const indent = Math.min(6, Math.max(0, node.attrs.indent + (increase ? 1 : -1)))
        tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent })
      })
      return true
    })
    .run()
}

export function printDocument(html: string) {
  const frame = document.createElement('iframe')
  frame.hidden = true
  frame.title = 'Print'
  frame.onload = () => {
    const view = frame.contentWindow
    if (!view) return
    view.onafterprint = () => frame.remove()
    view.print()
  }
  frame.srcdoc = clean(html)
  document.body.append(frame)
}
