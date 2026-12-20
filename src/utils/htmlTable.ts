import { generateHTML } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table'
import type { JSONContent } from '@tiptap/core'

const extensions = [StarterKit, Table, TableRow, TableCell, TableHeader]

/**
 * Простая синхронная функция для prettify HTML (без внешних зависимостей).
 * Работает через DOM API — корректно обрабатывает вложенные элементы,
 * атрибуты и смешанный контент внутри ячеек таблицы.
 */
function prettifyHtml(html: string): string {
  const container = document.createElement('div')
  container.innerHTML = html.trim()

  function serializeNode(node: Node, indent: number): string {
    const pad = '  '.repeat(indent)

    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim()
      return text ? `${pad}${text}` : ''
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return ''

    const el = node as Element
    const tag = el.tagName.toLowerCase()

    let open = `<${tag}`
    for (let i = 0; i < el.attributes.length; i++) {
      const attr = el.attributes[i]
      open += ` ${attr.name}="${attr.value}"`
    }
    open += '>'

    const childNodes = Array.from(el.childNodes).filter(
      (n) => n.nodeType === Node.ELEMENT_NODE || n.textContent?.trim(),
    )

    if (childNodes.length === 0) {
      return `${pad}${open}</${tag}>`
    }

    // Единственный текстовый дочерний узел — в одну строку
    if (childNodes.length === 1 && childNodes[0].nodeType === Node.TEXT_NODE) {
      const text = childNodes[0].textContent?.trim()
      return `${pad}${open}${text}</${tag}>`
    }

    // Несколько дочерних узлов — в несколько строк
    const inner = childNodes
      .map((n) => serializeNode(n, indent + 1))
      .filter(Boolean)
      .join('\n')
    return `${pad}${open}\n${inner}\n${pad}</${tag}>`
  }

  return Array.from(container.childNodes)
    .filter((n) => n.nodeType === Node.ELEMENT_NODE)
    .map((n) => serializeNode(n, 0))
    .join('\n')
}

export function tableToHtml(node: JSONContent): string {
  const rawHtml = generateHTML(
    { type: 'doc', content: [node] },
    extensions,
  )
  return prettifyHtml(rawHtml)
}

export const HtmlTable = Table.extend({
  renderMarkdown(node: JSONContent) {
    return tableToHtml(node)
  },
} as any)