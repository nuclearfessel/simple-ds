import { visit } from 'unist-util-visit'

/**
 * Pass fence meta (e.g. ` ```bash minimal `) through as class names on `code`
 * so DocsMdxCode can pick Chrome=Minimal vs Toolbar.
 */
export function remarkFenceChrome() {
  return (tree) => {
    visit(tree, 'code', (node) => {
      if (!node.meta && !node.lang) return
      node.data ??= {}
      node.data.hProperties ??= {}

      const existing = node.data.hProperties.className
      const classes = Array.isArray(existing)
        ? [...existing]
        : existing
          ? [String(existing)]
          : []

      if (node.lang) {
        const langClass = `language-${node.lang}`
        if (!classes.includes(langClass)) classes.push(langClass)
      }

      if (node.meta) {
        for (const part of String(node.meta).split(/\s+/)) {
          if (part && !classes.includes(part)) classes.push(part)
        }
        node.data.hProperties['data-meta'] = String(node.meta)
      }

      node.data.hProperties.className = classes
    })
  }
}
