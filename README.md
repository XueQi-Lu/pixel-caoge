# personal-site

黑白终端风格的个人作品集单页。纯静态构建，产物输出到 `dist/`，按「GitHub 仓库 → Cloudflare Pages 自动构建」的方式部署。

- 纯黑底 + 纯白字，2px 白边、`rounded-lg` 窗口卡片，仿 mac 窗口条（白底 + 三个黑点）
- 标题用 VT323（终端/CRT 字形），正文用 JetBrains Mono，均为自托管 woff2
- `< SECTION />` 大标题、`❯` 提示符、二进制底纹、跑马灯、`[x]` 任务清单等游戏化细节
- 单页：Hero / 关于 / 项目 / 技能 / 联系方式
- 入场动画全部走 CSS + IntersectionObserver，无 Framer Motion
- 内容集中在 `src/content.ts`，当前为占位文案

## 技术栈

| 层 | 选择 |
| --- | --- |
| 构建 | Vite 7（静态输出 `dist/`） |
| UI | React 19 + TypeScript |
| 样式 | Tailwind CSS 3 + 少量自定义 CSS（窗口卡片、二进制底纹、跑马灯） |
| 动效 | CSS transition/keyframes + IntersectionObserver |
| 字体 | VT323 + JetBrains Mono（woff2 自托管，`font-display: swap`） |
| 部署 | Cloudflare Pages（GitHub 自动构建） |

## 本地运行

要求 Node.js **20.19+ 或 22**（仓库内 `.nvmrc` 固定 22，`package.json` 的 `engines` 同步声明）。

```bash
npm install
npm run dev        # http://localhost:5173
```

## 构建与预览

```bash
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # http://localhost:4173 （预览构建产物）
npm run typecheck  # 只做类型检查
```

构建产物结构：

```text
dist/
├── index.html
├── favicon.svg
├── og.png                 # 1200×630 分享图
├── robots.txt
├── sitemap.xml
├── _headers               # Cloudflare Pages 缓存 / 安全头
├── fonts/
│   ├── vt323-latin.woff2
│   ├── jetbrains-mono-latin.woff2
│   └── OFL-*.txt
└── assets/
    ├── index-*.css
    └── index-*.js
```

## 替换占位内容

**姓名、简介、项目、链接都在 [`src/content.ts`](./src/content.ts)**，文件顶部有 TODO 清单：

1. `site.name` / `handle` / `role` / `level` / `location` / `status` / `tagline`
2. `site.email` 与 `site.socials`（GitHub / X / Bilibili 等，按需增删）
3. `about.paragraphs` / `about.facts` / `about.quest`（当前主线任务）
4. `projects`：四条占位项目，替换标题、简介、标签、年份与外链
5. `skills` / `stats` / `traits`

还会用到的位置：

| 位置 | 改什么 |
| --- | --- |
| `index.html` | `<title>`、description、canonical、OG/Twitter、Person JSON-LD |
| `public/og.png` | 分享图（1200×630），换名字/域名后同步重做 |
| `public/robots.txt` / `public/sitemap.xml` | `Sitemap` 与 `<loc>` 里的域名 |
| `public/favicon.svg` | 站点图标（当前是像素剑占位） |
| `tailwind.config.js` | 颜色（`void / paper / ash / smoke`）与字体 |
| `src/index.css` | 窗口卡片、二进制底纹、入场动画等视觉效果 |

占位符统一写成 `YOUR NAME`、`your-handle`、`you@example.com`、`PROJECT_0x`、`your-domain.example`，搜索这些字符串即可确认没有遗漏。

### 换成自己的域名

SEO 相关链接统一使用占位域名 `https://your-domain.example`，上线前全局搜索并替换：

- `index.html`：`canonical`、`og:url`、`og:image`、`twitter:image`、JSON-LD 的 `url` / `image` / `sameAs`
- `public/robots.txt`：`Sitemap:`
- `public/sitemap.xml`：`<loc>` 与 `<lastmod>`
- `public/og.png`：右下角域名（重新生成时改）

## 性能与无障碍

- **字体**：`public/fonts/*.woff2` 自托管，`index.html` 里 preload，CSS 中 `font-display: swap`；不请求 Google Fonts CDN。
- **动效**：无 Framer Motion；入场用 CSS class + IntersectionObserver，进度条用 CSS 变量 `--w`。
- **低端机**：`prefers-reduced-motion: reduce` 下关闭入场位移、跑马灯、光标闪烁和过渡。
- **对比度**：正文使用 `text-white/70` 及以上（黑底对比度 ≥ 7:1）；`white/40` 只用于装饰括号与分隔符。
- **键盘**：首个可聚焦元素是「跳到主内容」；所有交互元素有 2px 白色 `:focus-visible` 描边。
- **点击区域**：导航、按钮、联系行、返回顶部均 ≥ 44px。
- **装饰元素**：二进制底纹、窗口圆点、跑马灯、箭头等均标记 `aria-hidden`。

## 部署到 Cloudflare Pages（通过 GitHub 自动构建）

前置：把本仓库推送到你的 GitHub 账号（本地已有 commit，尚未配置远端）。

1. 在 GitHub 新建仓库（例如 `personal-site`），按提示添加远端并推送：
   ```bash
   git remote add origin git@github.com:<your-account>/personal-site.git
   git push -u origin main
   ```
2. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，授权并选择该仓库。
3. 构建设置：
   | 配置项 | 值 |
   | --- | --- |
   | Framework preset | `Vite` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/`（仓库根目录就是项目时留空） |
   | Node version | `22`（Settings → Environment variables 添加 `NODE_VERSION=22`，或依赖 `.nvmrc`） |
   | Environment variables | 无 |
4. **Save and Deploy**。首次构建完成后会得到 `https://<project>.pages.dev`。
5. 之后每次 push 到 `main` 会自动构建；Pull Request 会生成预览部署。

### 缓存与安全头（`public/_headers`）

`public/_headers` 会原样复制到 `dist/_headers`，Cloudflare Pages 自动读取：

- `/assets/*`、`/fonts/*`：`max-age=31536000, immutable`（文件名带 hash 或字体不常变）
- `/`、`/index.html`：`max-age=0, must-revalidate`，保证发版后立即拿到新 HTML
- 全站追加 `X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy`

### 自定义域名

项目 → **Custom domains** → **Set up a custom domain** → 输入域名并按提示配置 DNS：

- 域名也在同一 Cloudflare 账号：通常自动写入 CNAME；
- 在外部 DNS：添加 `CNAME <子域> <project>.pages.dev`。

绑定后记得把上面的 `your-domain.example` 全部替换成真实域名。

### Web Analytics

- 打开 Cloudflare Dashboard → **Workers & Pages** → 选择本项目 → **Metrics / Web Analytics** → **Enable**。Pages 项目启用后会自动注入 beacon，无需改代码。
- 如果想复用其它站点的 Web Analytics：在 **Web Analytics** 页面复制 JS snippet，粘贴到 `index.html` 的 `</body>` 前。
- 部署后在浏览器 Network 面板确认 beacon 请求返回 200，并在仪表盘看到访问数据。

其它说明：

- 当前是单页 + 锚点导航，**不需要** SPA 回退规则。若以后加 `react-router` 等前端路由，再在 `public/_redirects` 写 `/* /index.html 200`。
- Cloudflare Pages 会自动执行依赖安装，不需要把 `node_modules` 或 `dist/` 提交进仓库。
- 本地预览：`npm run preview`，默认 <http://localhost:4173>。

## 目录结构

```text
personal-site/
├── index.html              # 字体 preload、SEO/OG/Twitter、JSON-LD
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .nvmrc                  # Node 22
├── .gitignore              # node_modules / dist / env
├── public/
│   ├── favicon.svg
│   ├── og.png              # 1200×630 分享图
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── _headers            # 缓存与安全头
│   └── fonts/              # 自托管 woff2 + OFL 许可证
└── src/
    ├── main.tsx
    ├── App.tsx             # skip link、固定导航、主内容偏移
    ├── index.css           # 字体、窗口卡片、reveal、二进制底纹
    ├── content.ts          # ← 内容都在这里
    └── components/
        ├── TopBar.tsx      # 滚动反色品牌块、移动端菜单
        ├── Hero.tsx        # Hero + PlayerCard + Ticker
        ├── About.tsx
        ├── Projects.tsx    # mac 窗口式项目卡片
        ├── Loadout.tsx     # 技能 / 装备栏 / CSS 属性条
        ├── Contact.tsx
        ├── Footer.tsx      # 二进制条 + 边框版权框
        ├── Reveal.tsx      # IntersectionObserver + CSS 入场
        ├── SectionHeading.tsx
        └── PixelAvatar.tsx # 16×16 单色像素头像（内联 SVG）
```

## 字体许可

- VT323：SIL Open Font License 1.1，见 `public/fonts/OFL-VT323.txt`
- JetBrains Mono：SIL Open Font License 1.1，见 `public/fonts/OFL-JetBrainsMono.txt`

视觉方向参考了 [nuonuo-888/token-template](https://github.com/nuonuo-888/token-template)（ISC）的黑白终端语言；未复制其代码、文案或素材，字体也已替换为上述 OFL 字体。
