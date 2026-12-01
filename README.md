# personal-site

游戏 HUD 风格的个人作品集单页。纯静态构建，产物输出到 `dist/`，按「GitHub 仓库 → Cloudflare Pages 自动构建」的方式部署。

- 深色底 + 霓虹青/品红强调色，像素标题字 + 等宽正文
- 卡片做成「任务面板 / 装备栏」，带斜切角、扫描线、hover 扫光与入场动效
- 单页：Hero / 关于 / 项目 / 技能 / 联系方式
- 响应式，移动端单列；无 3D，动效使用 CSS + Framer Motion
- 内容全部集中在 `src/content.ts`，当前为占位文案

## 技术栈

| 层 | 选择 |
| --- | --- |
| 构建 | Vite 7（静态输出 `dist/`） |
| UI | React 19 + TypeScript |
| 样式 | Tailwind CSS 3 + 少量自定义 CSS（扫描线、故障字、跑马灯、扫光） |
| 动效 | Framer Motion（入场/进度条）+ CSS keyframes |
| 字体 | Press Start 2P（标题/HUD）+ JetBrains Mono（正文），Google Fonts |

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
└── assets/
    ├── index-*.css
    └── index-*.js
```

## 替换占位内容

**所有姓名、简介、项目、链接都在 [`src/content.ts`](./src/content.ts)**，文件顶部有 TODO 清单：

1. `site.name` / `handle` / `role` / `level` / `location` / `status` / `tagline`
2. `site.email` 与 `site.socials`（GitHub / X / Bilibili 等，按需增删）
3. `about.paragraphs` / `about.facts` / `about.quest`（当前主线任务）
4. `projects`：四条占位项目，替换标题、简介、标签、年份、外链与主题色 `tint`
5. `skills` / `stats` / `traits`

还会用到的位置：

| 位置 | 改什么 |
| --- | --- |
| `index.html` | `<title>`、description、OG 标题/描述、`lang` |
| `public/favicon.svg` | 站点图标（当前是像素剑占位） |
| `tailwind.config.js` | 主题色 `neon / magenta / lime / amber` 等 |
| `src/index.css` | 扫描线、故障字、跑马灯等视觉效果 |

占位符统一写成 `YOUR NAME`、`your-handle`、`you@example.com`、`PROJECT_0x`，搜索这些字符串即可确认没有遗漏。

## 目录结构

```text
personal-site/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .nvmrc                  # Node 22
├── .gitignore              # node_modules / dist / env
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── content.ts          # ← 内容都在这里
    └── components/
        ├── TopBar.tsx
        ├── Hero.tsx        # Hero + PlayerCard + Ticker
        ├── About.tsx
        ├── Projects.tsx
        ├── Loadout.tsx     # 技能 / 装备栏 / 属性条
        ├── Contact.tsx
        ├── Footer.tsx
        ├── Reveal.tsx      # 统一入场动效
        ├── SectionHeading.tsx
        └── PixelAvatar.tsx # 16×16 像素头像（内联 SVG，无图片依赖）
```

## 部署到 Cloudflare Pages（通过 GitHub 自动构建）

前置：把本仓库推送到你的 GitHub 账号（本地已有一次 commit，尚未配置远端）。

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
5. 自定义域名：项目 → **Custom domains** → **Set up a custom domain** → 输入域名并按提示配置 DNS：
   - 域名也在同一 Cloudflare 账号：通常自动写入 CNAME；
   - 在外部 DNS：添加 `CNAME <子域> <project>.pages.dev`。
6. 之后每次 push 到 `main` 会自动构建；Pull Request 会生成预览部署。

说明：

- 当前是单页 + 锚点导航，**不需要** SPA 回退规则。若以后加 `react-router` 等前端路由，再在 `public/_redirects` 写 `/* /index.html 200`。
- Cloudflare Pages 会自动执行依赖安装，不需要把 `node_modules` 或 `dist/` 提交进仓库。
- 本地预览：`npm run preview`，默认 <http://localhost:4173>。

## 备注

- 字体通过 Google Fonts CDN 引入；如果目标用户网络访问不稳定，建议下载 woff2 自托管并删除 `index.html` 中的 `fonts.googleapis.com` / `fonts.gstatic.com` 引用。
- 已处理 `prefers-reduced-motion`：关闭故障字、跑马灯、浮动与入场位移动画。
- 首屏不使用 Three.js / 3D 资源；动效主要是 CSS 与少量 Framer Motion。
