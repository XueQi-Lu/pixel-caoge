import { footer, log, seo, site } from '../content'

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character)

const origin = () => seo.domain.replace(/\/+$/, '')
export const absolute = (path: string): string => `${origin()}${path.startsWith('/') ? path : `/${path}`}`

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogType: 'website' | 'article'
  jsonLd?: string
}

export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  minutes: number
  bodyHtml: string
}

// 日志页的顶栏不带脚本：窄屏用一个紧凑链接行代替汉堡菜单，免得为了一个按钮把整个 bundle 拉进来。
function topBar(): string {
  const links = [
    { href: '/', label: 'HOME' },
    { href: '/log/', label: 'LOG' },
    { href: '/#contact', label: 'CO-OP' },
  ]
  const items = links
    .map(
      (link, index) => `${index > 0 ? '<span class="divider-slash text-sm" aria-hidden="true">/</span>' : ''}
            <a class="nav-link" href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`,
    )
    .join('\n        ')

  return `    <header class="border-b border-white/20 bg-black">
      <div class="shell flex h-16 items-center justify-between gap-2">
        <a href="/" class="flex min-h-[44px] items-center border-2 border-white bg-white px-3 text-black" aria-label="${escapeHtml(`${site.name} — 回到首页`)}">
          <span class="display text-2xl leading-none">${escapeHtml(site.name)}</span>
        </a>
        <nav class="flex items-center" aria-label="主导航">
        ${items}
        </nav>
      </div>
    </header>`
}

function bottomBar(): string {
  return `    <footer class="border-t border-white/15 py-10">
      <div class="shell flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.18em] text-white/50">
        <p>${escapeHtml(seo.title)}</p>
        <p>${escapeHtml(footer.tech)}</p>
        <p><a class="hover:text-white" href="/">${escapeHtml(log.backHome)}</a></p>
      </div>
    </footer>`
}

function shell(meta: PageMeta, cssHref: string, main: string): string {
  const ogImage = absolute(seo.ogImage)
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#000000" />
    <meta name="color-scheme" content="dark" />
    <meta name="robots" content="index,follow" />

    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />

    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />

    <link rel="preload" href="/fonts/vt323-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin />

    <link rel="icon" type="image/png" sizes="48x48" href="/favicon.png" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="alternate" type="application/rss+xml" title="${escapeHtml(log.title)}" href="${escapeHtml(absolute('/rss.xml'))}" />
    <link rel="stylesheet" href="/${cssHref}" />
${meta.jsonLd ? `    <script type="application/ld+json">\n      ${meta.jsonLd}\n    </script>\n` : ''}  </head>
  <body>
${topBar()}
${main}
${bottomBar()}
  </body>
</html>
`
}

function entryRow(post: Post): string {
  const tags = post.tags
    .map(
      (tag) =>
        `<span class="inline-flex items-center border border-white/40 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-white/70 group-hover:border-black/30 group-hover:text-black/70">${escapeHtml(tag)}</span>`,
    )
    .join('')

  return `        <li>
          <a href="/log/${encodeURIComponent(post.slug)}/" class="group block px-4 py-5 transition-colors duration-150 hover:bg-white sm:px-6">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span class="text-[11px] uppercase tracking-[0.18em] text-white/50 group-hover:text-black/60">${escapeHtml(post.date)}</span>
              <span class="text-[10px] uppercase tracking-[0.18em] text-white/50 group-hover:text-black/60">${post.minutes} ${escapeHtml(log.readLabel)}</span>
            </div>
            <h2 class="display mt-1 text-2xl text-white group-hover:text-black sm:text-3xl">${escapeHtml(post.title)}</h2>
            <p class="mt-2 max-w-2xl text-sm leading-6 text-white/70 group-hover:text-black/80">${escapeHtml(post.summary)}</p>
            <p class="mt-3 flex flex-wrap gap-2">${tags}</p>
          </a>
        </li>`
}

export function renderIndexPage(posts: Post[], cssHref: string): string {
  const rows =
    posts.length > 0
      ? posts.map(entryRow).join('\n')
      : `        <li class="px-4 py-6 text-sm text-white/60 sm:px-6">${escapeHtml(log.emptyNote)}</li>`

  const main = `    <main id="main" class="shell pt-10 sm:pt-14">
      <p class="text-[10px] uppercase tracking-[0.2em] text-white/50">${escapeHtml(log.kicker)}</p>
      <h1 class="display mt-3 text-5xl sm:text-6xl">${escapeHtml(log.title)}</h1>
      <p class="mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-white/70">${escapeHtml(log.note)}</p>

      <section class="window mt-10" aria-labelledby="log-index">
        <div class="window-bar">
          <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <p class="window-title">${escapeHtml(log.windowTitle)}</p>
          <p class="shrink-0 text-[10px] uppercase tracking-[0.16em] text-black/60">${posts.length} ${posts.length === 1 ? 'entry' : 'entries'}</p>
        </div>
        <p class="border-b border-white/15 px-4 py-2.5 text-[11px] text-white/40 sm:px-6">$ ls -1 ./content/posts</p>
        <ul class="divide-y divide-white/15" id="log-index">
${rows}
        </ul>
      </section>
    </main>`

  return shell(
    {
      title: `${log.title} — ${seo.title}`,
      description: log.note.replace(/\s+/g, ' ').slice(0, 160),
      canonical: absolute('/log/'),
      ogType: 'website',
    },
    cssHref,
    main,
  )
}

export function renderPostPage(post: Post, cssHref: string, prev?: Post, next?: Post): string {
  const url = absolute(`/log/${encodeURIComponent(post.slug)}/`)
  const tags = post.tags
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join(' ')
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: site.name, url: absolute('/') },
    publisher: { '@type': 'Person', name: site.name },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
  }).replace(/</g, '\\u003c')

  const neighbours = [
    prev ? `<a href="/log/${encodeURIComponent(prev.slug)}/" class="window card-lift group block flex-1 px-4 py-4"><span class="block text-[10px] uppercase tracking-[0.18em] text-white/50">← NEWER</span><span class="mt-1 block text-sm text-white">${escapeHtml(prev.title)}</span></a>` : '',
    next ? `<a href="/log/${encodeURIComponent(next.slug)}/" class="window card-lift group block flex-1 px-4 py-4"><span class="block text-[10px] uppercase tracking-[0.18em] text-white/50">OLDER →</span><span class="mt-1 block text-sm text-white">${escapeHtml(next.title)}</span></a>` : '',
  ].filter(Boolean)

  const neighbourBlock =
    neighbours.length > 0
      ? `
      <nav class="mt-8 flex flex-col gap-3 sm:flex-row" aria-label="上下篇">${neighbours.join('\n      ')}</nav>`
      : ''

  const main = `    <main id="main" class="shell pt-8 sm:pt-12">
      <a href="/log/" class="inline-flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-white">${escapeHtml(log.backLog)}</a>

      <article class="window mt-2">
        <div class="window-bar">
          <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <p class="window-title">${escapeHtml(`${post.slug}.md`)}</p>
          <p class="shrink-0 text-[10px] uppercase tracking-[0.16em] text-black/60">${escapeHtml(post.date)}</p>
        </div>
        <header class="border-b border-white/15 px-5 py-8 sm:px-8">
          <h1 class="display text-3xl text-white sm:text-5xl">${escapeHtml(post.title)}</h1>
          <p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-white/50">
            <span>${escapeHtml(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>${post.minutes} ${escapeHtml(log.readLabel)}</span>${tags ? `
            <span aria-hidden="true">·</span>
            <span class="flex flex-wrap gap-2">${tags}</span>` : ''}
          </p>
          <p class="mt-4 max-w-2xl text-sm leading-7 text-white/70">${escapeHtml(post.summary)}</p>
        </header>
        <div class="log-body px-5 py-8 sm:px-10">
${post.bodyHtml}
        </div>
      </article>${neighbourBlock}
    </main>`

  return shell(
    {
      title: `${post.title} — ${seo.title}`,
      description: post.summary || seo.description,
      canonical: url,
      ogType: 'article',
      jsonLd,
    },
    cssHref,
    main,
  )
}
