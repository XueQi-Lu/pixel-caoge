import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { seo, site } from './src/content'

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character)

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')
const siteUrl = `${trimTrailingSlash(seo.domain)}/`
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

const tokens: Record<string, string> = {
  __SITE_TITLE__: escapeHtml(seo.title),
  __SITE_DESCRIPTION__: escapeHtml(seo.description),
  __SITE_NAME__: escapeHtml(site.name),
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

// 纯静态站点：构建产物固定落在 dist/，Cloudflare Pages 直接取这个目录
export default defineConfig({
  plugins: [siteMetaPlugin(), react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
