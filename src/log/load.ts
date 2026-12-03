import { readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { Marked } from 'marked'
import { parse as parseYaml } from 'yaml'
import { escapeHtml, type Post } from './render'

const FRONTMATTER = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/

// 正文里的原始 HTML 一律转义成可见文字：文章从 Pages CMS 写进来，不该有机会塞 script 或内联样式。
const parser = new Marked({ gfm: true, breaks: false })
parser.use({
  renderer: {
    html: (token) => escapeHtml(token.text),
  },
})

type Raw = Record<string, unknown>

const asString = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')

const asTagList = (value: unknown): string[] =>
  Array.isArray(value)
    ? value
        .map((item) => asString(item))
        .filter((item) => item !== '')
    : []

// 文件名可能来自 Pages CMS 的模板（中文标题会留在文件名里），而 URL 段要稳定可敲。
// 所以先取 frontmatter 的 slug，没有就清洗文件名；清洗完什么都不剩就报错，别悄悄发一个百分号编码的地址。
function slugOf(fields: Raw, file: string): string {
  const source = asString(fields.slug) || basename(file, '.md')
  const cleaned = source
    .toLowerCase()
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (cleaned === '') {
    throw new Error(`[log] ${file}: 文件名清洗后不剩字符，在 frontmatter 里补一个拉丁 slug`)
  }
  return cleaned
}

function dateOf(fields: Raw, file: string): string {
  const matched = asString(fields.date).match(/^\d{4}-\d{2}-\d{2}/)
  if (!matched) throw new Error(`[log] ${file}: date 需要 YYYY-MM-DD`)
  return matched[0]
}

// 去掉代码块和 Markdown 记号，只用来估阅读时长和兜底摘要。
function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>+\s?/gm, '')
    .replace(/^\s{0,3}([-*+]|\d+\.)\s+/gm, '')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// 中文按 400 字/分、拉丁按 220 词/分估，四舍五入到分钟、至少 1 分钟。口径是估算，不是实测。
// CJK 只数这三段码点（扩展 A / 基本区 / 兼容表意文字），写成十六进制区间免得正则里塞裸汉字。
const CJK_RANGES: [number, number][] = [
  [0x3400, 0x4dbf],
  [0x4e00, 0x9fff],
  [0xf900, 0xfaff],
]

function countCjk(text: string): number {
  let count = 0
  for (const char of text) {
    const point = char.codePointAt(0) ?? 0
    if (CJK_RANGES.some(([from, to]) => point >= from && point <= to)) count += 1
  }
  return count
}

function readingMinutes(body: string): number {
  const text = plainText(body)
  const words = (text.match(/[a-z0-9][a-z0-9'-]*/gi) ?? []).length
  return Math.max(1, Math.round(countCjk(text) / 400 + words / 220))
}

function readPost(path: string, file: string, includeDrafts: boolean): Post | null {
  const source = readFileSync(path, 'utf8')
  const matched = source.match(FRONTMATTER)
  if (!matched) throw new Error(`[log] ${file}: 缺少 --- 包起来的 frontmatter`)

  const fields = (parseYaml(matched[1]) ?? {}) as Raw
  const body = source.slice(matched[0].length)

  if (asString(fields.status).toLowerCase() === 'draft' && !includeDrafts) return null

  const title = asString(fields.title)
  if (title === '') throw new Error(`[log] ${file}: frontmatter 缺少 title`)
  const summary = asString(fields.summary) || plainText(body).slice(0, 120)

  return {
    slug: slugOf(fields, file),
    title,
    date: dateOf(fields, file),
    summary,
    tags: asTagList(fields.tags),
    minutes: readingMinutes(body),
    bodyHtml: parser.parse(body, { async: false }),
  }
}

/** 读 content/posts/*.md，按日期倒序；draft 默认不进产物。 */
export function loadPosts(dir: string, includeDrafts = false): Post[] {
  let files: string[]
  try {
    files = readdirSync(dir).filter((file) => file.toLowerCase().endsWith('.md'))
  } catch (error) {
    // 文章目录是 git 里有内容才存在的目录，一篇都没有时按空列表处理，让目录页显示 emptyNote。
    if ((error as { code?: unknown }).code === 'ENOENT') return []
    throw error
  }
  return files
    .map((file) => readPost(join(dir, file), file, includeDrafts))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)))
}
