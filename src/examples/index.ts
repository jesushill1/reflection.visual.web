import { defineAsyncComponent, type Component } from 'vue'

const demos = import.meta.glob<{ default: Component }>('./*/*.vue')
const sources = import.meta.glob<string>('./*/*.vue', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const examples = new Map(
  Object.entries(demos).map(([path, load]) => [
    path,
    {
      component: defineAsyncComponent(load),
      source: sources[path]!.replace(/\r\n/g, '\n')
        .replace(/^\/\/.*$/gm, '')
        .replace(/\n{3,}/g, '\n')
        .replace(/<style lang="css"[\s\S]*$/, '')
        .trim(),
    },
  ]),
)
export function example(name: string, type: 'basic' | 'variants' | 'guides') {
  if (type === 'guides') name = name.charAt(0).toUpperCase() + name.slice(1)
  const suffix = type === 'basic' ? 'Basic' : type === 'variants' ? 'Variants' : 'Guide'
  return examples.get('./' + type + '/' + name + suffix + '.vue')
}
