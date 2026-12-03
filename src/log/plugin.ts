import { join } from 'node:path'
import type { Plugin } from 'vite'
import { loadPosts } from './load'
import { renderIndexPage, renderPostPage } from './render'

/**
 * /log 的页面在构建期落盘：每篇一个目录，标题、OG、正文都不依赖 JS。
 * 想本地看草稿就 `LOG_DRAFTS=1 npm run build`，正式构建不带这个变量。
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
      const css = Object.keys(bundle).find((key) => key.endsWith('.css'))
      if (!css) throw new Error('[log] 产物里没有 CSS，日志页会没有样式')

      const posts = loadPosts(join(root, 'content', 'posts'), drafts)
      this.emitFile({ type: 'asset', fileName: 'log/index.html', source: renderIndexPage(posts, css) })

      posts.forEach((post, index) => {
        // 列表按日期倒序，所以上一篇是更新的、下一篇是更早的。
        const source = renderPostPage(post, css, posts[index - 1], posts[index + 1])
        this.emitFile({ type: 'asset', fileName: `log/${post.slug}/index.html`, source })
      })
    },
  }
}
