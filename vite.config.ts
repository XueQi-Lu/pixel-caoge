import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { projects, seo, site } from './src/content'

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')
const siteUrl = `${trimTrailingSlash(seo.domain)}/`

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const ogImageUrl = /^https?:\/\//.test(seo.ogImage)
  ? seo.ogImage
  : `${trimTrailingSlash(seo.domain)}${seo.ogImage.startsWith('/') ? '' : '/'}${seo.ogImage}`

const personJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: siteUrl,
  image: ogImageUrl,
  jobTitle: site.role,
  description: seo.description,
  sameAs: site.socials.map((social) => social.href).filter((href) => href.startsWith('http')),
}).replace(/</g, '\\u003c')

// 无 JS 兜底里的项目入口：链接和标题仍然只从 site.json 取，不手写第二份。
const noScriptLinks = projects
  .filter((project) => project.href.startsWith('http'))
  .map(
    (project) =>
      `<li><a href="${escapeHtml(project.href)}">${escapeHtml(
        `${project.code} · ${project.title}`,
      )}</a></li>`,
  )
  .join('\n        ')

const tokens: Record<string, string> = {
  __SITE_TITLE__: escapeHtml(seo.title),
  __SITE_DESCRIPTION__: escapeHtml(seo.description),
  __SITE_NAME__: escapeHtml(site.name),
  __SITE_ROLE__: escapeHtml(site.role),
  __SITE_TAGLINE__: escapeHtml(site.tagline),
  __SITE_EMAIL__: escapeHtml(site.email),
  __NOSCRIPT_LINKS__: noScriptLinks,
  __SITE_URL__: escapeHtml(siteUrl),
  __OG_IMAGE_URL__: escapeHtml(ogImageUrl),
  __OG_IMAGE_ALT__: escapeHtml(`${site.name} — 个人作品集封面`),
  __PERSON_JSON_LD__: personJsonLd,
}

/** 构建时把 content/site.json 的 SEO 字段注入 index.html，CMS 改完即可生效。 */
function siteMetaPlugin(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html.replace(/__[A-Z_]+__/g, (token) => tokens[token] ?? token)
    },
  }
}

/** 单页站只有一条 URL，但 robots.txt 和 index.html 都指向 /sitemap.xml，产物里得真有这个文件。 */
function sitemapPlugin(): Plugin {
  return {
    name: 'site-sitemap',
    apply: 'build',
    generateBundle() {
      const source = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeHtml(siteUrl)}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source })
    },
  }
}

// 纯静态站点：构建产物固定落在 dist/，Cloudflare Pages 直接取这个目录
export default defineConfig({
  plugins: [react(), siteMetaPlugin(), sitemapPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
