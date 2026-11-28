import { toString } from 'mdast-util-to-string'
import type { Root } from 'mdast'

export default function remarkReadingTime() {
  return (tree: Root) => {
    const words = toString(tree).split(/\s+/).filter(Boolean).length
    const minutes = Math.max(1, Math.round(words / 230))
    const yaml = tree.children.find((n) => n.type === 'yaml')
    if (yaml && 'value' in yaml) yaml.value += `\nreadingMinutes: ${minutes}`
  }
}
