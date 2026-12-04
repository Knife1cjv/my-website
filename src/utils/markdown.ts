/**
 * 极简 Markdown 渲染器
 * 只支持写博客真正会用到的语法：标题、段落、列表、引用、代码块、加粗、行内代码、链接、分隔线。
 * 不引入第三方依赖，避免为了一篇文章解析器多背 30KB。
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function inline(text: string): string {
  let out = escapeHtml(text)

  // 先把行内代码占位，避免其中内容被继续当作语法解析
  const codes: string[] = []
  out = out.replace(/`([^`]+)`/g, (_m, code: string) => {
    codes.push(code)
    return `\u0000${codes.length - 1}\u0000`
  })

  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>',
  )
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => `<code>${codes[Number(i)]}</code>`)

  return out
}

const isSpecial = (line: string) =>
  /^(#{1,4}\s|>|```|[-*]\s|\d+\.\s|-{3,}$)/.test(line)

export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const out: string[] = []
  let listType: 'ul' | 'ol' | null = null
  let i = 0

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`)
      listType = null
    }
  }

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    // 代码块
    if (trimmed.startsWith('```')) {
      closeList()
      const lang = trimmed.slice(3).trim()
      const buffer: string[] = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buffer.push(lines[i])
        i += 1
      }
      i += 1
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : ''
      out.push(`<pre><code${cls}>${escapeHtml(buffer.join('\n'))}</code></pre>`)
      continue
    }

    // 空行
    if (!trimmed) {
      closeList()
      i += 1
      continue
    }

    // 标题
    const heading = /^(#{1,4})\s+(.*)$/.exec(trimmed)
    if (heading) {
      closeList()
      const level = heading[1].length
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`)
      i += 1
      continue
    }

    // 分隔线
    if (/^-{3,}$/.test(trimmed)) {
      closeList()
      out.push('<hr />')
      i += 1
      continue
    }

    // 引用
    if (/^>\s?/.test(trimmed)) {
      closeList()
      const buffer: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        buffer.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      out.push(`<blockquote><p>${inline(buffer.join(''))}</p></blockquote>`)
      continue
    }

    // 列表
    const bullet = /^[-*]\s+(.*)$/.exec(trimmed)
    const ordered = /^\d+\.\s+(.*)$/.exec(trimmed)
    if (bullet || ordered) {
      const type: 'ul' | 'ol' = bullet ? 'ul' : 'ol'
      if (listType !== type) {
        closeList()
        out.push(`<${type}>`)
        listType = type
      }
      out.push(`<li>${inline((bullet ?? ordered)![1])}</li>`)
      i += 1
      continue
    }

    // 段落
    closeList()
    const buffer: string[] = [trimmed]
    i += 1
    while (i < lines.length) {
      const next = lines[i].trim()
      if (!next || isSpecial(next)) break
      buffer.push(next)
      i += 1
    }
    out.push(`<p>${inline(buffer.join(''))}</p>`)
  }

  closeList()
  return out.join('\n')
}
