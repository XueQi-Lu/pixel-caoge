import { join } from 'node:path'
import type { Plugin } from 'vite'
import { log, seo, site } from '../content'
import { loadPosts } from './load'
import { absolute, escapeHtml, renderIndexPage, renderPostPage, type Post } from './render'

const rfc822 = (date: string): string => new Date(`${date}T00:00:00Z`).toUTCString()
const xmlUrl = (loc: string, lastmod: string, changefreq: string, priority: string): string =>
  `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`

function renderRss(posts: Post[]): string {
  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${escapeHtml(absolute(`/log/${post.slug}/`))}</link>
      <guid isPermaLink="true">${escapeHtml(absolute(`/log/${post.slug}/`))}</guid>
      <pubDate>${rfc822(post.date)}</pubDate>
      <description>${escapeHtml(post.summary)}</description>
    </item>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(`${log.title} — ${site.name}`)}</title>
    <link>${escapeHtml(absolute('/log/'))}</link>
    <description>${escapeHtml(seo.description)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeHtml(absolute('/rss.xml'))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}

function renderSitemap(posts: Post[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const latest = posts.length > 0 ? posts[0].date : today
  const urls = [
    xmlUrl(absolute('/'), today, 'monthly', '1.0'),
    xmlUrl(absolute('/log/'), latest, 'weekly', '0.8'),
    ...posts.map((post) => xmlUrl(absolute(`/log/${post.slug}/`), post.date, 'monthly', '0.6')),
  ].join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

/**
 * 构建期把 content/posts/*.md 落成 /log 的静态页，顺带生成 RSS 与 sitemap——
 * 这两样都要读同一份文章列表，放在一起比在 vite.config 里再解析一次省事。
 * 想本地看草稿：`LOG_DRAFTS=1 npm run build`；正式构建不带这个变量，draft 不进产物。
 */
export function logPlugin(options: { drafts?: boolean } = {}): Plugin {
  const drafts = options.drafts === true
  let root = ''

  return {
    name: 'site-log',
    apply: 'build',
    configResolved(config) {
      root = config.root
    },
    generateBundle(_options, bundle) {
      if (!log.enabled) {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap([]) })
        return
      }

      const css = Object.keys(bundle).find((key) => key.endsWith('.css'))
      if (!css) throw new Error('[log] 产物里没有 CSS，日志页会没有样式')

      const posts = loadPosts(join(root, 'content', 'posts'), drafts)
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap(posts) })
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: renderRss(posts) })
      this.emitFile({ type: 'asset', fileName: 'log/index.html', source: renderIndexPage(posts, css) })

      posts.forEach((post, index) => {
        // 列表按日期倒序，所以上一篇是更新的、下一篇是更早的。
        const source = renderPostPage(post, css, posts[index - 1], posts[index + 1])
        this.emitFile({ type: 'asset', fileName: `log/${post.slug}/index.html`, source })
      })
    },
  }
}
