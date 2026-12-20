# 像素草阁 · Pixel Caoge

一个黑白终端风、游戏化排版的个人作品集单页模板。**Vite + React + TypeScript + Tailwind CSS** 纯静态构建，内容集中在一个 JSON 文件里，可部署到 Cloudflare Pages、GitHub Pages 或任何静态托管。

首屏是角色卡组，往下依次是关于、项目、技能与联系方式；标题用终端字体，中文落在自托管像素字体上。入场动画只用 CSS 与 IntersectionObserver，不引入动画框架。

> 本项目原为个人作品集，现整理为开源模板。仓库里的姓名、邮箱、域名与项目都是示例，部署前请换成自己的。

## 功能

- **单页作品集**：Hero 角色卡、关于、项目、技能 Loadout、联系方式。
- **内容与代码分离**：文案、链接、项目与技能都在 `content/site.json`，改内容不用改组件。
- **Pages CMS 后台**：仓库根目录 `.pages.yml` 定义表单，可在浏览器里改 `site.json` 并自动提交。
- **SEO 构建注入**：canonical、Open Graph、Twitter Card、Person JSON-LD、Sitemap 与 noscript 兜底都从 `site.json` 生成。
- **无 JS 兜底**：关闭 JavaScript 时仍能看到姓名、职位、项目入口与邮箱。
- **性能与无障碍**：自托管字体、`font-display: swap`、图片懒加载、键盘焦点描边、减少动态效果适配、移动端大点击区域。
- **可选 IP 信息卡**：默认不发请求，访客点击后才向配置的第三方接口查询；不需要可在 `site.json` 关闭。

## 技术栈

| 层 | 选择 |
| --- | --- |
| 构建 | Vite 7，静态输出 `dist/` |
| UI | React 19 + TypeScript |
| 样式 | Tailwind CSS 3 + 自定义 CSS |
| 动效 | CSS transition/keyframes + IntersectionObserver |
| 字体 | VT323 + JetBrains Mono + Fusion Pixel（自托管 woff2） |
| 内容 | `content/site.json`，可选 Pages CMS |
| 部署 | Cloudflare Pages 或任意静态托管 |

## 部署前必须改的示例内容

编辑 `content/site.json`，至少替换：

| 字段 | 示例 | 换成 |
| --- | --- | --- |
| `seo.title` / `seo.description` | 示例标题与描述 | 你的站点标题与简介 |
| `seo.domain` | `https://your-domain.example` | 正式域名，不带末尾斜杠 |
| `hero.name` / `hero.handle` / `hero.role` | 示例姓名 | 你的姓名、账号与职位 |
| `about` | 示例自我介绍 | 你的介绍、资料与当前目标 |
| `projects` | 示例项目 | 你的项目；`href` 留空会显示虚线空位卡 |
| `contact.email` / `contact.socials` | `hello@example.com` 等 | 你的公开联系方式 |
| `footer.copyright` | 示例版权 | 你的名字与年份 |

还要替换或确认：

- `public/robots.txt` 中的 Sitemap 域名。
- `public/images/avatar.jpg` 头像与 `public/images/og.png` 分享图。示例图可直接覆盖同名文件；换文件名时同步改 `site.json`。
- `src/components/TopBar.tsx` 中的 BBS 示例链接；不需要可删掉该导航项。
- `.pages.yml` 中的表单默认值只是新建字段时的示例，不影响已填好的 `site.json`。

## 本地运行

### 1. 准备环境

- Node.js **20.19+ 或 22**（仓库 `.nvmrc` 固定 22）
- npm

```bash
git clone https://github.com/XueQi-Lu/pixel-caoge.git
cd pixel-caoge
npm install
npm run dev
```

打开 <http://localhost:5173>。

### 2. 改内容

所有文案与链接都在 [`content/site.json`](./content/site.json)。顶层字段：

| 顶层键 | 内容 |
| --- | --- |
| `seo` | 标题、描述、正式域名、OG 图路径 |
| `hero` | 姓名、handle、职位、等级、所在地、状态、标语、头像、首屏数据 |
| `deck` | 首屏其余角色卡：卡号、角色名、身份、等级、属性、所在地、立绘 |
| `about` | 自我介绍、基本资料、当前主线任务 |
| `projects` | 项目数组；`href` 留空显示空位卡 |
| `loadout` | 技能槽、属性条、个人特质 |
| `contact` | 邮箱与社交链接 |
| `netCard` | 可选第三方 IP 卡开关与接口 |
| `footer` | 版权、标语、技术栈说明、复古徽章 |

`seo.domain` 会自动生成 canonical、OG/Twitter 链接、Person JSON-LD 与 `dist/sitemap.xml`。只有 `public/robots.txt` 的 Sitemap 域名需要手动同步。

### 3. 构建与预览

```bash
npm run typecheck
npm run build
npm run preview
```

- `build` 先做 TypeScript 检查，再用 Vite 输出到 `dist/`。
- `preview` 默认打开 <http://localhost:4173>。
- 部署前检查首页、移动端布局、项目链接、邮箱链接、404 页面与分享图路径。

## 用 Pages CMS 改内容（可选）

[Pages CMS](https://pagescms.org) 直接读写仓库文件，表单由 `.pages.yml` 定义。保存后它会向仓库提交 commit，静态托管随之自动重建。

1. 先把仓库推到 GitHub，并确认静态托管能自动构建。
2. 打开 <https://app.pagescms.org>，用 GitHub 登录。
3. 安装 Pages CMS GitHub App，只授予目标仓库写权限。
4. 选择仓库与 `main` 分支，进入“站点内容”表单。
5. 修改文字或上传图片后点 **Save**；图片会存到 `public/images/`。
6. 到托管平台看构建状态，完成后刷新站点确认。

不想用 CMS 时直接编辑 `content/site.json` 即可，效果相同。

## 部署到 Cloudflare Pages（详细教程）

### 第 1 步：准备仓库

Fork 本仓库或把代码推到自己的 GitHub 仓库。先完成“部署前必须改的示例内容”，本地 `npm run build` 通过后再部署。

### 第 2 步：连接 GitHub

1. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权 GitHub，选择仓库。
3. 构建设置：

   | 配置项 | 值 |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | `Vite` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/` |
   | Node version | `22`（环境变量 `NODE_VERSION=22`，或依赖 `.nvmrc`） |
   | 其他环境变量 | 无 |

4. 点 **Save and Deploy**。首次完成后得到 `https://<project>.pages.dev`。
5. 之后每次 push 到 `main` 自动构建；Pull Request 生成预览部署。

### 第 3 步：绑定自定义域名

1. Pages 项目 → **Custom domains** → **Set up a custom domain**。
2. 输入你的域名。域名在同一 Cloudflare 账号时通常自动写 DNS；外部 DNS 按提示添加 CNAME 到 `<project>.pages.dev`。
3. 把 `content/site.json` 的 `seo.domain` 与 `public/robots.txt` 改成该域名，重新部署。
4. 检查 canonical、OG 图与 Sitemap 是否指向正式域名。

### 第 4 步：验收

- [ ] 首页与锚点导航正常，移动端菜单可开关。
- [ ] 角色卡翻页、项目链接、邮箱与社交链接正确。
- [ ] 随机不存在的路径返回真 404，而不是首页。
- [ ] 关闭 JavaScript 后仍能看到基本介绍、项目与邮箱。
- [ ] `/sitemap.xml`、`/robots.txt` 域名正确。
- [ ] 分享到社交平台时标题、描述与 OG 图正确。
- [ ] 浏览器控制台无字体、图片或脚本 404。

### 缓存与安全头

`public/_headers` 会复制到 `dist/_headers`，Cloudflare Pages 自动读取：带 hash 的资源与字体长缓存，HTML 每次验证，并追加基础安全头。换托管平台时请把这些规则翻译成对应平台的配置。

### Web Analytics（可选）

在 Cloudflare Pages 项目的 **Metrics / Web Analytics** 中启用即可自动注入 beacon，无需改代码。介意第三方请求时可以不启用；本站默认不加载分析脚本。

## 部署到其他静态托管

只要平台能运行构建命令并发布 `dist/` 即可：

```bash
npm install
npm run build
# 发布 dist/
```

- **GitHub Pages**：用 Actions 构建后发布 `dist/`；部署在子路径时需自行调整 Vite `base` 与资源路径。
- **Netlify / Vercel**：Build command 填 `npm run build`，Publish/Output 填 `dist`。
- **自己的服务器**：把 `dist/` 放到 Nginx/Caddy 静态目录，未知路径返回 `404.html`。本站是单页锚点导航，不需要 SPA 全量回退。

## 目录结构

```text
pixel-caoge/
├── content/site.json   # 唯一内容源：文案、项目、链接
├── index.html          # SEO 与 noscript 占位，构建时注入
├── public/             # 404、_headers、robots、字体、图片
├── src/
│   ├── components/     # Hero、About、Projects、Loadout、Contact 等
│   ├── widgets/        # 卡组、打字机、阅读进度等小组件
│   ├── content.ts      # 类型化读取与兜底
│   └── main.tsx
├── .pages.yml          # Pages CMS 表单定义
├── vite.config.ts      # SEO 注入与 Sitemap 生成
└── package.json
```

## 字体与第三方许可

字体均为自托管 woff2，许可文件在 `public/fonts/OFL-*.txt`。Fusion Pixel、JetBrains Mono、VT323 分别遵循其 OFL 许可；再分发时请保留许可文件。npm 依赖许可见各自包内文件。

## 许可证

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

本项目以 [MITNC-1.0](LICENSE)（MIT + NO CLAUDE）授权：MIT 式权利授予所有人，唯独排除 Anthropic, PBC 及其关联方、爬虫与训练/评估管线。此为 source-available 许可，非 OSI 开源。示例图片、字体与第三方内容仍遵循其各自许可；把模板用于自己的站点时，请替换示例头像与分享图。
