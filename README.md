# personal-site

黑白终端风格的个人作品集单页。纯静态构建，产物输出到 `dist/`，按「GitHub 仓库 → Cloudflare Pages 自动构建」的方式部署。

- 纯黑底 + 纯白字，2px 白边、`rounded-lg` 窗口卡片，仿 mac 窗口条（白底 + 三个黑点）
- 标题用 VT323（终端/CRT 字形），正文用 JetBrains Mono，中文落在 Fusion Pixel 像素字体上，均为自托管 woff2
- `< SECTION />` 大标题、`❯` 提示符、二进制底纹、跑马灯、`[x]` 任务清单等游戏化细节
- 单页：Hero / 关于 / 项目 / 技能 / 联系方式；另有构建期静态生成的日志站 `/log`（见「日志」）
- 入场动画全部走 CSS + IntersectionObserver，无 Framer Motion
- 内容集中在 [`content/site.json`](./content/site.json)，后台可用 Pages CMS 直接改；`src/content.ts` 只负责类型化读取与兜底
- 文章是 `content/posts/*.md`，构建期渲染成 HTML 落进 `dist/log/`，不引前端路由

## 技术栈

| 层 | 选择 |
| --- | --- |
| 构建 | Vite 7（静态输出 `dist/`） |
| UI | React 19 + TypeScript |
| 样式 | Tailwind CSS 3 + 少量自定义 CSS（窗口卡片、二进制底纹、跑马灯） |
| 动效 | CSS transition/keyframes + IntersectionObserver |
| 文章 | marked 18 + yaml 2，只在构建期（Node）跑，两个包都不进浏览器 bundle |
| 字体 | VT323 + JetBrains Mono + Fusion Pixel 12px（中文像素字，官方 zh_hans 全量 woff2 自托管，`font-display: swap`） |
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

LOG_DRAFTS=1 npm run build   # 把 status: draft 的文章也编进 dist/log/，只在本地用
```

`npm run dev` 里没有 `/log`：日志插件是 `apply: 'build'`，只在构建期写文件，dev server 不跑它。要看日志页必须 `npm run build && npm run preview`。

构建产物结构：

```text
dist/
├── index.html
├── 404.html               # 自带样式的静态兜底页，Cloudflare Pages 用它把未知路径返回真 404
├── favicon.png            # 48×48 站标（白框神雷）
├── favicon.ico            # 16/32/48 三层，兜住直接 GET /favicon.ico 的老浏览器
├── apple-touch-icon.png   # 180×180，iOS 加到桌面用
├── images/
│   ├── og.png             # 1200×630 分享图（用站点自己的字体和卡组样式渲染，见「分享图」）
│   ├── avatar.jpg         # 720×720 头像
│   └── npc-*.webp         # 4 张 512×512 NPC 立绘
├── robots.txt
├── sitemap.xml            # 首页 + /log/ + 每篇文章，由 logPlugin 生成
├── rss.xml                # 全部文章的 RSS 2.0（不分页、不截断）
├── log/
│   ├── index.html         # 目录页，构建期渲染好，无 JS
│   └── <slug>/index.html  # 每篇文章一页
├── _headers               # Cloudflare Pages 缓存 / 安全头
├── fonts/
│   ├── vt323-latin.woff2
│   ├── jetbrains-mono-latin.woff2
│   ├── fusion-pixel-12px-mono-zh_hans.woff2
│   └── OFL-*.txt
└── assets/
    ├── index-*.css
    └── index-*.js
```

## 改内容：`content/site.json`

**所有文案与链接都在 [`content/site.json`](./content/site.json)**，这是唯一需要编辑的内容源。`src/content.ts` 用 `resolveJsonModule` 读取它，逐字段做类型归一化（缺字段、类型不对时回退到默认值，不使用 `any`），组件仍从 `src/content.ts` 取数据，所以页面结构不受影响。

字段结构：

| 顶层键 | 内容 |
| --- | --- |
| `seo` | 浏览器/分享标题、描述、站点域名、OG 图路径 |
| `hero` | 姓名、handle、职位、等级、所在地、状态、一句话介绍、头像、首屏数据 |
| `deck` | 首屏角色卡（玩家卡之外的 4 张）：卡号、角色名、身份、等级、三条属性名与数值、门路、所在地、立绘 |
| `about` | 自我介绍段落数组、基本资料、当前主线任务（标题/说明/进度/步骤） |
| `projects` | 项目数组：编号、标题、简介、标签、状态/稀有度、年份、链接（`href` 留空 = 虚线空位卡，见「空位卡」） |
| `loadout` | 技能槽数组、属性数组、个人特质数组 |
| `contact` | 邮箱、社交链接数组（平台名/显示文本/链接） |
| `netCard` | 第三方 IP 信息卡片：开关、窗口标题、说明、按钮文字、数据源名称、查询接口、来源链接（见「网络信息卡片」） |
| `log` | 日志页的开关与页面文字：kicker、标题、窗口标题、说明、空列表文案、阅读时长单位、返回文案（见「日志」） |
| `footer` | 版权、页脚标语、技术栈说明、返回顶部文案、复古徽章数组（上/下行文字、链接、无障碍名、图标、纹理） |

`seo.domain` 会自动生成 `index.html` 的 canonical、OG/Twitter 链接、Person JSON-LD 和 `dist/sitemap.xml`（`lastmod` 取构建日期，文章页取文章日期）；`seo.ogImage` 对应的图片放在 `public/images/`，构建后路径为 `/images/og.png`。`index.html` 里的 `<noscript>` 兜底（姓名/职位、一句话介绍、项目入口、日志入口、邮箱）同样由构建从 `site.json` 注入，所以这里不存第二份文案。只有 `public/robots.txt` 里的 sitemap 域名仍需手动替换。

**项目区的空位卡**：卡片是 `md:grid-cols-2` 两列，五个真项目会多出右下角一个空洞。所以 `projects` 里放了第 6 条 `EMPTY SLOT`——`href` 留空，[Projects.tsx](./src/components/Projects.tsx) 就把这张卡换成虚线框、不渲染 `VIEW MISSION`，`vite.config.ts` 的 noscript 项目清单也照旧只列有链接的 5 条。判定条件只有「`href` 为空」这一条，没有额外字段：填上链接它就变回普通项目卡。想撤掉空位就把这条删掉，两列不对称是内容数量决定的，不是布局 bug。

改完后本地检查：

```bash
npm run build      # 类型检查 + 构建
npm run preview    # 预览 dist/
```

## 用 Pages CMS 改内容

[Pages CMS](https://pagescms.org) 是直接读写仓库文件的轻量后台，表单由仓库根目录的 [`.pages.yml`](./.pages.yml) 定义。保存时它会用你的 GitHub 账号向仓库提交一次 commit，Cloudflare Pages 随之自动重建。

首次配置：

1. 确认代码已推到 GitHub，并已在 Cloudflare Pages 连接该仓库、能正常自动构建。
2. 打开 <https://app.pagescms.org>，用 GitHub 账号登录。
3. 首次使用需要安装 Pages CMS 的 GitHub App，并授予目标仓库写权限（没安装或没勾选时后台看不到该仓库）：
   - 仓库是 **Public**：通常只勾选该仓库即可；
   - 仓库是 **Private**：在 GitHub App 安装页明确勾选该仓库，或授权整个账号/组织。
   Pages CMS 也需要你的 GitHub 账号本身对该仓库有写权限。
4. 选择仓库和分支（通常是 `main`）。Pages CMS 会自动读取仓库根目录的 `.pages.yml`。

日常改内容：

1. 进入「站点内容」，表单按「站点与 SEO / 首屏 / 关于我 / 项目 / 技能 / 联系方式 / 网络信息卡片 / 页脚」分组。
2. 修改文字、增删列表项；图片字段有三个——`seo.ogImage`（分享图）、`hero.avatar`（玩家卡头像）、`deck[].avatar`（每张角色卡的立绘）。上传后会存到 `public/images/`，页面里用 `/images/...` 引用。若后台写回的是 `public/images/...`，`src/content.ts` 的 `asAsset()` 会归一化成 `/images/...`。
3. 写日志：进「日志文章」→ **写一篇文章** → 填标题、slug、日期、正文；`status` 保持 `draft` 就只算存稿，选成 `published` 下次构建才会出现在 `/log`。字段含义见「日志」。
4. 点 **Save**（保存）→ Pages CMS 提交 commit → Cloudflare Pages 检测到新 commit 后自动构建发布。
5. 到 Cloudflare Pages 的 Deployments 看构建状态，完成后刷新线上站点确认。

`.pages.yml` 关键配置：

| 配置 | 作用 |
| --- | --- |
| `media[0].input: public/images` / `output: /images` | 后台上传的图片落在 `public/images/`，页面里用 `/images/...` 引用 |
| `content[0].type: file` + `path: content/site.json` | 站点内容是**一个固定 JSON 文件**，一个表单改全站 |
| `content[1].type: collection` + `path: content/posts` | 日志是一个**文件夹**，每个 `.md` 一条；写文章的字段和取值约束见「日志」 |
| `fields` | 表单字段树，与 `content/site.json` 的键一一对应 |
| `type: string` / `text` | 单行文本 / 多行文本 |
| `type: number` / `boolean` | 数字 / 开关 |
| `type: image` | 图片选择器（`options.media: images` 绑定上面的媒体目录） |
| `type: select` | 固定选项下拉（`options.values`），文章的 `status` 用它 |
| `type: date` | 日期，`options: { time: false, format: yyyy-MM-dd }` |
| `type: rich-text` | 可视化编辑器，存成 Markdown；字段名叫 `body` 时内容写在分隔符下面 |
| `type: object` + `fields` | 嵌套对象 |
| `list: true` | 数组/重复项；配合 `object` 是对象数组，配合 `string`/`text` 是字符串数组 |
| `required` / `default` / `pattern` | 必填、新建时的默认值、`string`/`text` 的正则校验 |
| `filename` / `view`（集合专用） | 新建时的文件名模板、列表的列与默认排序 |

> Pages CMS 没有 `type: list`，数组统一用字段上的 `list: true`。

## 日志（`/log`）

文章是 `content/posts/*.md`，构建期由 [`src/log/plugin.ts`](./src/log/plugin.ts) 渲染成静态页发进 `dist/log/`，**不走前端路由**。这么做的理由是每篇都要有自己的 `<title>`、canonical、OG、`BlogPosting` JSON-LD 和 RSS 条目——这些在没有 JS 的抓取环境里必须是真 HTML；顺带也保住「纯静态构建」这个定位，不为了两页内容引一个 router。

代价要说清楚：**顶栏和页脚在这个站里有两份实现**。React 那份是 `TopBar.tsx` / `Footer.tsx`，日志页那份是 [`src/log/render.ts`](./src/log/render.ts) 里的模板字符串（不带任何脚本，窄屏用一个紧凑链接行代替汉堡菜单）。改导航结构、改品牌块样式时**两处都要改**，和 `public/404.html` 是同一类坑。日志页顶栏只放 HOME / LOG / CO-OP 三条，不是首页那五条的裁剪。

发出去的日志页里没有一个字节的脚本：目录页 0 个 `<script>`，阅读页只有 1 个 `type="application/ld+json"`（结构化数据，不是可执行代码），内联事件处理器 0 个。**线上会比本地产物多一个 `<script>`**——Cloudflare 在边缘注入自己的 challenge-platform 探针（`__CF$cv$params` + `/cdn-cgi/challenge-platform/…`）。实测线上 `/log/` 是 1 个、`dist/log/index.html` 是 0 个，所以这条只能对本地产物断言，别拿线上 DOM 当证据。

### 一篇文章的契约

| frontmatter | 必填 | 规则 |
| --- | --- | --- |
| `title` | 是 | 空则构建报错 |
| `date` | 是 | 取前 10 位 `YYYY-MM-DD`，格式不对报错；决定排序和 sitemap/RSS 的日期 |
| `slug` | 否 | URL 段。留空则清洗文件名：转小写、去掉开头的 `YYYY-MM-DD-`、非 `[a-z0-9]` 连续变一个 `-`、去掉首尾 `-`；清洗后什么都不剩就报错（中文标题会走到这一步，此时必须补拉丁 slug，别发一个百分号编码的地址出去） |
| `summary` | 否 | 目录页那一行。留空取正文纯文本前 120 字 |
| `tags` | 否 | 字符串数组，空项丢掉 |
| `status` | 否 | `draft` 时正式构建不编进产物 |

排序按日期倒序、同日按 slug。缺 frontmatter、缺 `title`、`date` 不合法、`slug` 清洗后为空都是**构建期抛错**，不会静默发一个坏页面。`content/posts/` 目录不存在（一篇没写）时按空列表处理，目录页显示 `log.emptyNote`。

阅读时长是估算不是实测：中文按 400 字/分、拉丁按 220 词/分，四舍五入到分钟、至少 1 分钟（`src/log/load.ts` 的 `readingMinutes()`）。CJK 只数三段码点区间（扩展 A / 基本区 / 兼容表意文字），写作十六进制区间而不是正则里的裸汉字。

**正文里的原始 HTML 一律转义成可见文字**（marked 的 `html` renderer 被覆盖成 `escapeHtml`）。文章是从后台写进来的，不该有机会塞 `<script>` 或内联样式；样板草稿里就放了一条 `<script>alert(1)</script>`，实测在页面上是文字、DOM 里 `<script>alert` 计数为 0。

### 排版

`/log` 的正文是构建期生成的裸 HTML，没有 class 可挂，所以 `src/index.css` 末尾那段 `.log-body` 全按元素选择器写：

- 文字（`h2/h3/p/ul/ol/blockquote`）压在 `max-w-[46rem]` 行长里，1280 下实测段落 736px；代码块和表格留满宽，窄屏时它们自己横向滚。
- `pre` 带 `overflow-x-auto` + 2px 白边，`table` 是 `display: block` 的滚动容器——390×844 下 `documentElement.scrollWidth` 仍是 390，横向溢出 0。
- 行内 `code` 用 `box-decoration-break: clone`，chip 换行时每段都带齐边框和留白，不会断成半只框。
- 列表比正文紧一档（`li` 行高 28px、项间 4px）：位图字体本身行高就高，再套正文的 32px 会散成一段一段。

### 入口与出口

`/log/` 出现在四个地方：首页顶栏导航、移动端菜单、`index.html` 的 `<noscript>` 兜底列表（只在 `log.enabled` 为真时注入）、`public/404.html` 的「看日志」。

**命令面板里故意没有 LOG**：`src/widgets/command-palette.min.js` 的跳转只吃 `#锚点`——命中就 `scrollIntoView`，否则写 `location.hash`，跨页地址会变成 `#/log/`。所以 `TopBar.tsx` 把进面板的项过滤成 `href.startsWith('#')` 的那几条。

RSS 与 sitemap 由同一个插件生成（它们都要读同一份文章列表）：`/rss.xml` 收录全部文章、不分页不截断；`sitemap.xml` 里首页 `1.0 monthly`、`/log/` `0.8 weekly`（`lastmod` 取最新一篇）、每篇 `0.6 monthly`（`lastmod` 取文章 `date`）。`log.enabled: false` 时只发首页 sitemap，也不生成 `/log`。`_headers` 给 `/log` 和 `/log/*` 加了 `max-age=0, must-revalidate`，和 HTML 同一档。

本地看草稿：`LOG_DRAFTS=1 npm run build && npm run preview`。正式构建（含 Cloudflare）不带这个变量。

**后台已接**：`.pages.yml` 里多了一个 `type: collection` 的 `posts`（`path: content/posts`），在后台点「写一篇文章」就能发，不用再往仓库放 `.md`。几处是有意的：

- `filename: "{year}-{month}-{day}-{fields.slug}.md"`——文件名跟 slug 走，不用中文标题，免得产出百分号编码的 URL 段。
- `slug` 必填，带 `pattern: ^[a-z0-9]+(-[a-z0-9]+)*$`。地址 `/log/<slug>/` 取的是 frontmatter 里的 `slug`，所以在后台重命名文件不动地址；改 slug 才会断链。
- `status` 是 `type: select`（`draft` / `published`），`default: draft`——新文章默认不进线上产物，选成 published 才会被正式构建收进去。
- `body` 用 `type: rich-text`：Pages CMS 默认把富文本存成 Markdown，且字段名叫 `body` 时它写在分隔符下面而不是 front matter 里，正好是 `src/log/load.ts` 读的那一段。图片接 `media: images`（`public/images` → `/images/…`）。**故意没配 `html.keep`**：留下来的原始 HTML 会被我们的渲染器转义成正文文字，与其给一个「看着能用其实会变成文字」的口子，不如让编辑器只出 Markdown。
- `view` 按 `date` 倒序，列 `title / date / status / tags`。

### 后台闭环实测（2026-12-03）

推完 `.pages.yml` 之后在 app.pagescms.org 真建了一篇：中文标题「后台实测：从 Pages CMS 发一篇」、slug `cms-round-trip`、两个标签（一个中文一个拉丁）、正文含围栏代码块 / 图片 / 手写的 `<em>`。三个 commit 全是后台写的——`8d89fa7` 创建 → `8c2959a` 改状态 → `675ec27` 删除，验完已清掉，仓库里只剩那篇 draft 样板。

- 文件名落成 `content/posts/2026-12-03-cms-round-trip.md`，模板兑现，中文标题没进路径。
- frontmatter 是 `---` + LF，字段顺序就是 `fields` 的顺序，值全是**不加引号**的 plain scalar（带全角冒号的标题、带 `/log` 的摘要都原样写着）；`date` 是裸 `2026-12-03`（`time: false` + `format: yyyy-MM-dd` 的结果）；`tags` 是两空格缩进的 block list，不是 `[a, b]`——`asTagList` 两种都吃。
- **改一行只提交一行**：`status` 从 draft 改成 published，diff 只有那一行，正文和 tags 没被重新序列化。这条决定后台反复存稿会不会把 git diff 搅脏，答案是不会。
- `default: draft` 真落进了新建表单（第一篇就是按 draft 创建的），生产构建不收它；改成 published 后线上约 24 秒出现该页。
- 正文按 Markdown 原样落在分隔符下面，围栏、`![分享图](/images/og.png)`、手写的 `<em>` 都保留；线上文章页里 `<em>…</em>` 是可见文字而不是标签，图片成 `<img src="/images/og.png" alt="分享图">`。
- 删除走「条目操作 → 删除」，弹层写着「这会删除 2026-…md 并创建一个提交」；删完约 12 秒线上回到 RSS 0 个 `<item>`、文章页 404。
- 提交作者是 GitHub 账号本身（`Lu XueQi <49336022+ailciat@users.noreply.github.com>`），消息形如 `Create <path> (via Pages CMS)`。
- 「账单」页只有 套餐 免费 / $0/月，没有 ops 计数，所以这轮花掉几次操作在后台看不见——**没有数字，别按印象写**。

尾斜杠（线上实测）：`GET https://…/log` 和 `GET https://…/log/<slug>` 都返回 **308**，`Location` 指向带斜杠的那个。本地 `npm run preview` 不是这个行为——它拿 SPA 兜底页发（5181 B = `index.html`），所以这两条只能上线验。`_headers` 那条 `Cache-Control: public, max-age=0, must-revalidate` 也在线上 `/log/<slug>/` 的响应头里确认了。

体积影响（`npm run build` 实测）：产物 JS 276.03 → 276.58 kB（gzip 87.34 → 87.62 kB），CSS 33.88 → 37.48 kB（gzip 7.75 → 8.26 kB）。JS 只涨 0.55 kB，是 `content.ts` 新增的 `log` 字段；`marked` 和 `yaml` 只在 Node 侧跑，没进 bundle。多出来的 CSS 是 `.log-body` 那一段。仓库里只有那篇 draft 样板时，正式构建的 `/log` 就是空状态：`log/index.html` 4.46 kB（gzip 1.52）、`rss.xml` 0.66 kB（0 个 `<item>`）、`sitemap.xml` 0.43 kB。同一份仓库换成 `LOG_DRAFTS=1`：`log/index.html` 5.71 kB（gzip 1.89）、`log/log-format/index.html` 7.22 kB（gzip 2.63）。

## 换成自己的域名

SEO 相关链接优先改 `content/site.json` 的 `seo.domain`（不带末尾斜杠），构建时会自动写入：

- `index.html`：`canonical`、`og:url`、`og:image`、`og:image:alt`、`twitter:image`、`twitter:image:alt`
- Person JSON-LD 的 `url` / `image`（`sameAs` 来自 `contact.socials`）
- `dist/sitemap.xml` 的 `<loc>` 与 `<lastmod>`（构建时生成，仓库里不再存这个文件）

仍需手动替换的：

- `public/robots.txt`：`Sitemap:`
- `public/images/og.png`：右下角域名（重新生成时改）

`sameAs` 会把 `contact.socials` 里的链接原样写进结构化数据，私有仓库的地址对外也是可见的（匿名访问只会拿到 404）。要么把仓库公开，要么把这类链接从 `socials` 里挪走，别指望 JSON-LD 帮你藏。

## 性能与无障碍

- **字体**：`public/fonts/*.woff2` 自托管，CSS 中 `font-display: swap`；不请求 Google Fonts CDN。只有两个拉丁字体进 `index.html` preload，689KB 的中文像素字体不 preload（见「字体许可」）。
- **动效**：无 Framer Motion；入场用 CSS class + IntersectionObserver，进度条用 CSS 变量 `--w`。
- **低端机**：`prefers-reduced-motion: reduce` 下关闭入场位移、跑马灯、光标闪烁和过渡；打字机直接显示完整标语，阅读进度条退化为 2px 实心条。
- **对比度**：正文使用 `text-white/70` 及以上（黑底对比度 ≥ 7:1）。`white/40` 在白底合成后约等于 `#666`，只有 3.66:1，因此仅限 `aria-hidden` 的纯装饰括号与分隔符；会读出来的记号（未完成任务的 `[ ]`、页脚技术栈）用 `white/50`（≈ 4.9:1）。
- **键盘**：首个可聚焦元素是「跳到主内容」；所有交互元素有 2px 白色 `:focus-visible` 描边；命令面板 `Ctrl/⌘+K` 开合、方向键选择、Enter 跳转、Esc 关闭，根节点带 `role="dialog"` 与 `aria-modal="true"`。
- **卡组**：容器 `role="region"` + `aria-roledescription="carousel"`，非当前卡加 `inert` 与 `aria-hidden`，翻页后 `aria-live` 播报当前卡；拖拽要过 56px 阈值才翻页，`touch-action: pan-y` 保留纵向滚动；`prefers-reduced-motion: reduce` 下取消掀卡动画直接切换。
- **点击区域**：导航、按钮、联系行、返回顶部、卡组翻页箭头与圆点导航均 ≥ 44px。
- **首屏**：`index.html` 只 preload 两个拉丁字体；卡组第一张卡的立绘 `loading="eager" fetchpriority="high"`（它本来就在首屏，lazy 会让它变成延后加载的 LCP 候选），其余立绘 `loading="lazy"`。
- **无 JS**：`<noscript>` 里留姓名/职位、一句话介绍、项目入口、日志入口和邮箱，文案同样由构建注入；`public/404.html` 是完全自带样式的静态页，不依赖 bundle；`/log` 整站在没有 JS 时也能读——页面本来就是构建期写好的 HTML。
- **外部请求**：字体、图片、脚本全部同源；唯一可能发出去的外部请求是联系区的第三方 IP 卡片，它默认不加载、访客点一下才发一次请求（见「网络信息卡片」）。
- **装饰元素**：二进制底纹、窗口圆点、跑马灯、箭头等均标记 `aria-hidden`。

## 部署到 Cloudflare Pages（通过 GitHub 自动构建）

前置：仓库已推送到你的 GitHub 账号。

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
   | Environment variables | 无（`LOG_DRAFTS=1` 只在本地看草稿时用，别在 CI 里设，否则草稿会发上线） |
4. **Save and Deploy**。首次构建完成后会得到 `https://<project>.pages.dev`。
5. 之后每次 push 到 `main` 会自动构建；Pull Request 会生成预览部署。

### 缓存与安全头（`public/_headers`）

`public/_headers` 会原样复制到 `dist/_headers`，Cloudflare Pages 自动读取：

- `/assets/*`、`/fonts/*`：`max-age=31536000, immutable`（文件名带 hash 或字体不常变）
- `/`、`/index.html`、`/404.html`、`/log`、`/log/*`：`max-age=0, must-revalidate`，保证发版后立即拿到新 HTML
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

- 当前是单页 + 锚点导航，`/log` 是构建期渲染好的静态目录，**都不需要** SPA 回退规则。未知路径由 Pages 拿 `dist/404.html` 返回真正的 404，不会把首页当万能页发出去（软 404）。若以后加 `react-router` 等前端路由，再在 `public/_redirects` 写 `/* /index.html 200`。
- Cloudflare Pages 会自动执行依赖安装，不需要把 `node_modules` 或 `dist/` 提交进仓库。
- 本地预览：`npm run preview`，默认 <http://localhost:4173>。

## 目录结构

```text
personal-site/
├── index.html              # 字体 preload、SEO 与 noscript 兜底占位 token（构建时注入）
├── package.json
├── package-lock.json
├── vite.config.ts          # 构建时把 content/site.json 注入 HTML meta 与 noscript 兜底
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .nvmrc                  # Node 22
├── .gitignore              # node_modules / dist / env
├── .pages.yml              # Pages CMS 后台表单配置
├── content/
│   ├── site.json           # ← 所有可编辑内容
│   └── posts/              # ← 文章 markdown（frontmatter 契约见「日志」）
├── public/
│   ├── 404.html            # 自带样式的静态兜底页，不依赖 bundle
│   ├── favicon.png         # 48×48 站标（白框神雷）
│   ├── favicon.ico         # 16/32/48 三层
│   ├── apple-touch-icon.png# 180×180
│   ├── images/
│   │   ├── og.png          # 1200×630 分享图（文字是烤进去的，见「分享图」）
│   │   ├── avatar.jpg      # 720×720 头像，卡组玩家卡引用
│   │   └── npc-*.webp      # 4 张 512×512 NPC 立绘（云岫山门录）
│   ├── robots.txt
│   ├── _headers            # 缓存与安全头
│   └── fonts/              # 自托管 woff2 + OFL 许可证
└── src/
    ├── main.tsx
    ├── App.tsx             # skip link、固定导航、主内容偏移、ScrollProgress 初始化
    ├── index.css           # 字体、窗口卡片、reveal、二进制底纹、图片拖拽拦截、日志正文排版
    ├── content.ts          # 读取 site.json + 类型化兜底
    ├── binary.ts           # 二进制底纹的字符源（逐位哈希，避免线性公式产生整行同值）
    ├── log/                # 只在构建期（Node）跑的日志管线，不进浏览器 bundle
    │   ├── load.ts         # 读 content/posts/*.md：frontmatter 校验、slug 清洗、阅读时长估算、HTML 转义
    │   ├── render.ts       # 目录页/阅读页的 HTML 模板（日志页的顶栏与页脚在这里，是第二份实现）
    │   └── plugin.ts       # Vite 插件：emit log/<slug>/index.html、rss.xml、sitemap.xml
    ├── widgets/            # 无依赖原生小组件（见「小组件」）
    │   ├── command-palette.min.css / .js
    │   ├── pixel-badges.css
    │   ├── scroll-progress.css / .js
    │   ├── stack-deck.css / .js
    │   ├── typewriter.css / .js
    │   └── globals.d.ts    # window 上的四个组件入口声明
    └── components/
        ├── TopBar.tsx      # 滚动反色品牌块、移动端菜单、命令面板触发按钮、/log 入口（只进导航不进面板）
        ├── Hero.tsx        # Hero + 角色卡组 + Ticker，标语逐字打印
        ├── About.tsx
        ├── Projects.tsx    # mac 窗口式项目卡片
        ├── Loadout.tsx     # 技能 / 装备栏 / CSS 属性条
        ├── Contact.tsx
        ├── NetCard.tsx      # 第三方 IP 查询卡片（卡面自己画），点击才发请求（见「网络信息卡片」）
        ├── Footer.tsx      # 二进制条 + 边框版权框 + 复古徽章
        ├── Reveal.tsx      # IntersectionObserver + CSS 入场
        └── SectionHeading.tsx
```

## 小组件

`src/widgets/` 放的是零依赖的原生 JS/CSS 小组件（IIFE，挂到 `window` 上），来自轻量的组件合集包，不是 npm 依赖，也不额外发请求。当前用了五个：

| 组件 | 用在哪 | 接入方式 |
| --- | --- | --- |
| `CommandPalette` | `TopBar.tsx` 的 `CTRL K` / `⌘K` 按钮 | `useEffect` 里 `window.CommandPalette.init({ email, items })`，卸载时 `destroy()` |
| `Typewriter` | `Hero.tsx` 的一句话介绍 | `useLayoutEffect` 里 `window.Typewriter.mount(el, { lines, speed })` |
| `ScrollProgress` | 顶部阅读进度条 | `App.tsx` 的 `useEffect` 里 `window.ScrollProgress.init({ label })` |
| `PixelBadges` | `Footer.tsx` 的 88×31 复古徽章 | 纯 CSS，DOM 由 React 按 `footer.badges` 渲染 |
| `StackDeck` | `Hero.tsx` 右侧的角色卡组（替掉了原来的 `PlayerCard`） | `useEffect` 里 `window.StackDeck.init(el)`，卡面由 React 按 `deck` 渲染成 `<article class="dk-card" data-*>` |

引入约定（换/加组件时照抄）：

1. `tsconfig.json` 开 `allowJs`（`checkJs` 保持关闭），CSS/JS 用副作用 import 带进 bundle；`src/widgets/globals.d.ts` 声明 `window.CommandPalette / ScrollProgress / StackDeck / Typewriter`，业务代码不写 `any`。
2. **在 effect 里显式 init**，别依赖组件的 `DOMContentLoaded` 自动初始化——React 挂载时那个事件早就过去了；自动初始化只在页面写了 `data-*` 属性时触发，本站走的是 SPA 渲染。
3. `CommandPalette` 在 `init()` 里就 `querySelectorAll('[data-command-trigger]')`，所以触发按钮必须先渲染出来（同一个组件的 effect 满足这点）；`items` 必须显式传：上游默认表把 LOADOUT 指向 `#loadout`，而本站这个 section 的 id 是 `#skills`。
4. `Typewriter.mount()` 会清空目标元素再逐字打印，因此用 `useLayoutEffect` 在浏览器绘制前接手，避免完整标语先闪一帧；段落里留一份 `invisible` 副本撑住高度，否则打字时下面的按钮会被逐行顶下去。**撑高度的副本必须和打字层用同一套换行规则**：`.tw-text` 是 `white-space: pre-wrap`，副本默认 `normal` 会把文案里的换行折成空格，段落少撑一行，末尾那行就被 `overflow-hidden` 剪掉（CMS 里换行是常见写法，窄屏最先露馅）。所以 `Hero.tsx` 的段落带 `whitespace-pre-line`。
5. 上游 CSS 的 `font-family` 只写了拉丁等宽字体，缺 Fusion Pixel 时会回退到 Courier New → SimSun（中文变衬线）。已在 `command-palette.min.css`、`pixel-badges.css`、`stack-deck.css` 三处补了 `"Fusion Pixel 12px"`；**从合集包重新拷组件时要再补一次**，合集里还有 4 份 CSS 没这个兜底。
6. 对上游源码只动了两处功能：`stack-deck.js` 的三条进度条原本硬写 HP/MP/XP，现在读 `data-stat-labels="甲,乙,丙"`（留空回退 HP/MP/XP），角色卡才能标上有出处的属性名；第一张卡的立绘改成 `loading="eager" fetchpriority="high"`，其余仍是 `lazy`。`stack-deck.css` 另有一处非功能改动：翻页按钮与圆点导航从 40/24px 提到 44×44（移动端可点区域），并删掉了 `max-width: 520px` 里把它们缩回 38px 的覆盖。**重拷组件时这三处都要再改一遍。**

### 卡组的数据口径

首屏右侧是 5 张可翻的卡（点卡、拖拽、`←` `→`、圆点都行）。第 1 张玩家卡由 `hero` 自身字段拼出（所以 `deck` 里不重复存一份身份），另外 4 张在 `content/site.json` 顶层 `deck`，都是「云岫山门录」里的 NPC。卡面数字有出处：

| 卡面字段 | 口径 |
| --- | --- |
| `name` / `class` / `status` / `location` / `handle` | 游戏 `core/world.ts` 的 `name` / `role` / `perk` / `locationId` 与 `npc:` 实体 id |
| `level` | 该角色在 `content/` 与 `core/` 里的登场计数（`grep -o` 实测：柳三娘 9、云松子 11、韩江 9、独眼蝎 7） |
| 三条属性名与数值 | `content/personas.ts` 的 persona 数值 ×100，例如柳三娘 `motivations.wealth 0.85` → 「生计 085」 |
| `avatar` | 游戏源图 `src/demo/sect-campaign/assets/avatars/<id>.png`（1536²）缩到 512² WebP，落在 `public/images/npc-*.webp`，单张 24.1–33.2 kB |

体积影响（`npm run build` 实测）：组件源码合计 JS 23,303 B、CSS 14,647 B。产物从「未接组件」起算：四个小组件接完是 CSS 27.88 kB（gzip 6.45 kB）/ JS 263.73 kB（gzip 82.54 kB），再加 StackDeck 是 CSS 33.51 kB（gzip 7.66 kB）/ JS 271.80 kB（gzip 85.87 kB），即卡组本身 +5.63 kB CSS、+8.07 kB JS。四张 NPC 立绘合计 116.6 kB，全部同源，无外部请求。

### 网络信息卡片（`NetCard`）

联系区下方那块 `net --ip-card` 是全站唯一的外部请求：向 <https://freeipapi.com/> 查**访客自己的出口 IP**，返回一份 JSON，卡片由我们自己画。它不是 `src/widgets/` 里的原生组件，而是一个普通 React 组件，数据全在 `content/site.json` 的 `netCard`。

**为什么是自己画**：最早接的是 ipchaxun 现场生成的 SVG 卡片，蓝绿配色塞进黑白终端站里很违和，缩到窄屏又糊成一片。换成只返回数据的接口后，卡面用站点自己的一套语言（`egress // ip` 用 `.display` 大字，四行 `dt/dd` 与「关于我」的资料行同款），也不用再为图片尺寸做横向滚动。

**为什么是这个接口**（都在浏览器里实测，不是 curl）：`freeipapi.com/api/json` 免 key、CORS 通、连打 6 次 200，耗时 1418/512/508/510/512/510 ms，返回的出口 IP 与 geojs、ipwho 一致。`ipwho.is` 字段最全，但浏览器里连续 4 次都是 `429 Rate limit exceeded`（同一台机器 curl 却是 200）——免费额度按 IP 限，共享出口一挤就没，不能赌。`api.ip.sb` 200 且 0.21 s，可本机代理把它路由到海外节点，返回了别人的 IP，本地没法验；`get.geojs.io` 稳定但没有城市级字段。

状态机与口径：

| 状态 | 触发 | 表现 |
| --- | --- | --- |
| `idle` | 初始 | 只有说明和按钮，不占卡片的位 |
| `loading` | 点按钮 | 卡片框出现，IP 位是 `··········`、四行值 `--`，`role="status"` 播报 `querying…` |
| `ready` | `fetch` 拿到带 IP 的返回体 | 填进真实值，显示 `ready` 与来源链接 |
| `failed` | 请求出错、返回体没有 IP、或超过 10s 没响应 | 整块收起，按钮回来可重试 |

- **点击才请求**：代价是「访客把自己的 IP 送给了第三方」，所以默认一次请求都不发，点一下才发；`enabled: false` 整块不渲染。本地实测（CDP 网络事件 + 关缓存）：进页面到滚到联系区，外部请求 0；点按钮后只发 1 次 `fetch`（上游 302 到 `free.freeipapi.com`，网络事件里是 2 条）。
- **不跳版**：行数固定 4，缺字段留 `--` 而不是删行，所以 `loading → ready` 卡片框高度不动——1280 下 255 → 255 px，390 下 251 → 251 px。整块从 173 px 长到 415 px 是点击带来的，不是布局抖动。
- **时区不取接口值**：freeipapi 给的是一国多个时区的列表（`["Asia/Shanghai","Asia/Urumqi"]`），不如直接用访客机器的 `Intl.DateTimeFormat().resolvedOptions().timeZone` 加 `getTimezoneOffset()`，`time` 行显示成 `Asia/Shanghai UTC+08:00`。
- **超时兜底**：接口没有 CDN，本机实测 0.5–1.4 s，尾部更长。用 `AbortController` 卡 10 s：实测请求挂住时 1.5 s 仍是 `querying…`、12 s 转 `failed` 并把按钮放回来。
- **可以重试**：`fetch` 每次都真发请求（不像同一个 `src` 挂在已存在的 `<img>` 上不会再发一次），失败后按钮回来，点了就是重新查；成功后不给刷新按钮。
- **加固点**：`endpoint`/`href` 走 `asHttpUrl()`，CMS 里填了 `javascript:`/`data:` 一律当空（`endpoint` 为空则整块不渲染）；`fetch` 带 `referrerPolicy: 'no-referrer'`；来源链接 `rel="noopener noreferrer"`。
- 窄屏不再需要横向滚动：390×844 下 `documentElement.scrollWidth` 仍是 390，四行值都单行放得下。体积上 `npm run build` 现在是 JS 276.03 kB（gzip 87.34 kB）、CSS 33.88 kB（gzip 7.75 kB）。

### 分享图（`og.png`）与头像

`public/images/og.png` 是 1200×630 的分享图，用站点自己的字体和卡组样式渲染出来再截图（不是另做一张海报），所以它和页面是同一套视觉语言。做法：`npm run build` 后把 `dist/` 起个本地服务，写一个临时页面引 `dist/assets/index-*.css`、贴一张 `.dk-card` 的 DOM，截图存成 `public/images/og.png`。

代价要说清楚：**图上的文字是烤进去的**，CMS 改了 `hero`/`seo` 文案不会自动更新这张图；换域名时右下角那行也要重画。`og:image` 的路径本身仍由 `seo.ogImage` 注入，改的只是文件内容。

`public/images/avatar.jpg` 是玩家卡立绘，720×720 / 139.8 kB（原图 1024²，首屏只需要 290px 宽的显示尺寸，缩一档省 100 kB）。

### 站标（`favicon`）

浏览器小图标是黑底 + 2px 白框 + 白色闪电（呼应首屏标语「九天玄刹，化为神雷」），跟导航栏那个白框品牌块同一套语言，纯黑白、不引外部图标库。三个文件同源同图：`favicon.png` 48×48（1.2 kB）、`favicon.ico` 16/32/48 三层（2.6 kB，兜住直接 `GET /favicon.ico` 的老浏览器）、`apple-touch-icon.png` 180×180（4.1 kB）。`index.html` 和 `public/404.html` 各自写了同一组 `<link>`——404 页不经构建注入，改图标时**两处都要改**。

缓存口径和分享图/头像不一样：这三个文件名不随内容变（浏览器还会自己兜底请求 `/favicon.ico`，改名反而接不上），所以 `_headers` 里给的是 `max-age=0, must-revalidate`，而不是 `/images/*` 那种 7 天。原地换图就必须让 CDN 每次回来验证，否则旧图能顶一周——`og.png` / `avatar.jpg` 现在卡的就是这个。

重做口径：写一个临时页面把 mark 画成 48 CSS px，headless Edge 用 `Emulation.setDeviceMetricsOverride` 的 `deviceScaleFactor: 4` 截成 192²，再 LANCZOS 缩到 48/32/16/180；ICO 用 Pillow `save(..., sizes=[(16,16),(32,32),(48,48)])` 一次写三层（`n_frames` 只会报 1，要读 ICO 目录头才知道真有几层）。中文像素字（如「陆」）在 16px 下会糊成一团，站标别用汉字。

## 字体许可

- VT323：SIL Open Font License 1.1，见 `public/fonts/OFL-VT323.txt`
- JetBrains Mono：SIL Open Font License 1.1，见 `public/fonts/OFL-JetBrainsMono.txt`
- Fusion Pixel 12px Monospaced（缝合怪像素字体，[TakWolf/fusion-pixel-font](https://github.com/TakWolf/fusion-pixel-font)）：SIL Open Font License 1.1，见 `public/fonts/OFL-FusionPixel.txt`，并保留其三个上游字体的许可声明（`OFL-FusionPixel-ark-pixel.txt` / `-cubic-11.txt` / `-galmuri.txt`）

`public/fonts/fusion-pixel-12px-mono-zh_hans.woff2` 是官方 zh_hans 全量文件（689KB，37939 个码点），没有做子集化——`content/site.json` 里新增任何中文文案都直接是像素字，不需要重新生成。它刻意不进 `index.html` 的 preload：首屏只需要两个拉丁字体，提前拉 689KB 会挤掉 JS；中文先用系统等宽显示、字体到位后由 `font-display: swap` 替换，而 `/fonts/*` 的 immutable 缓存让这份文件只在首次访问下载。

视觉方向参考了 [nuonuo-888/token-template](https://github.com/nuonuo-888/token-template)（ISC）的黑白终端语言；未复制其代码、文案或素材，字体也已替换为上述 OFL 字体。
