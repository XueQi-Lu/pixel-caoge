/**
 * 站点内容总入口 —— 上线前只需要改这个文件。
 *
 * TODO(替换清单)
 * 1. site.name / handle / role / level / location / status / tagline
 * 2. site.email 与 site.socials 里的链接
 * 3. about.paragraphs / about.facts
 * 4. quest（当前主线任务）
 * 5. projects：标题、简介、标签、链接、配色
 * 6. skills / stats / traits
 */

export type Social = {
  label: string
  value: string
  href: string
}

export type Project = {
  code: string
  title: string
  summary: string
  tags: string[]
  rarity: string
  year: string
  href: string
  tint: string
}

export type Skill = {
  slot: string
  name: string
  level: number
}

export type Stat = {
  label: string
  value: number
}

export const site = {
  name: 'YOUR NAME', // TODO: 换成你的名字（英文或拼音，像素字体只覆盖拉丁字符）
  handle: '@your_handle', // TODO
  role: 'FULL-STACK DEVELOPER', // TODO
  level: 24, // TODO
  location: 'YOUR CITY / REMOTE', // TODO
  status: 'OPEN TO WORK',
  tagline:
    '占位定位：一句话说清你是谁、在做什么。比如「把想法做成能跑起来的产品，前端、后端和一点点不该写的 shader」。',
  email: 'you@example.com', // TODO
  socials: [
    {
      label: 'GITHUB',
      value: 'github.com/your-handle',
      href: 'https://github.com/your-handle', // TODO
    },
    {
      label: 'X / TWITTER',
      value: 'x.com/your-handle',
      href: 'https://x.com/your-handle', // TODO
    },
    {
      label: 'BILIBILI',
      value: 'space.bilibili.com/000000',
      href: 'https://space.bilibili.com/000000', // TODO
    },
  ] satisfies Social[],
  stats: [
    { label: 'LEVEL', value: '24' },
    { label: 'QUESTS', value: '12' },
    { label: 'XP', value: '8.6K' },
  ],
}

export const about = {
  paragraphs: [
    '你好，我是 YOUR NAME。这里是一段占位自我介绍：用两三句话说清你的身份、做过什么、现在在找什么。',
    '第二段占位：可以写你的工作方式、偏好的技术栈，或者一个让人记住你的小细节。别写成简历，写成 NPC 台词更像这个站点。',
    '第三段占位（可删）：目前开放 [全职 / 远程 / 外包] 机会，欢迎带着具体问题来聊。',
  ],
  facts: [
    { label: 'BASE', value: 'YOUR CITY' },
    { label: 'CLASS', value: 'FULL-STACK' },
    { label: 'LANG', value: 'ZH / EN' },
  ],
  quest: {
    title: '主线任务：找到下一支队伍',
    detail: '占位文案：正在寻找 [职位 / 合作方向]，偏好 [远程 / 城市]，可到岗时间 [随时]。',
    progress: 60,
    steps: [
      { text: '整理作品集与项目复盘', done: true },
      { text: '开放合作档期（占位）', done: true },
      { text: '等待你的组队邀请', done: false },
    ],
  },
}

export const projects: Project[] = [
  {
    code: '01',
    title: 'PROJECT_01 · NEON DASH',
    summary:
      '占位项目简介：一句话说明它解决了什么问题、你负责哪部分、结果如何。建议 40–60 字，卡片里读起来刚好。',
    tags: ['React', 'TypeScript', 'WebGL'],
    rarity: 'LEGENDARY',
    year: '2026',
    href: 'https://github.com/your-handle', // TODO
    tint: '#5ef2ff',
  },
  {
    code: '02',
    title: 'PROJECT_02 · PIXEL QUEST',
    summary: '占位项目简介：可以是 Side Project、开源库或一次性能优化，写清你的贡献与可验证的结果。',
    tags: ['Node.js', 'PostgreSQL', 'Docker'],
    rarity: 'EPIC',
    year: '2025',
    href: 'https://github.com/your-handle', // TODO
    tint: '#ff3ea5',
  },
  {
    code: '03',
    title: 'PROJECT_03 · API ARENA',
    summary: '占位项目简介：第三个项目。没有链接就换成仓库地址或 Case Study，别留空链接。',
    tags: ['Go', 'Redis', 'K8s'],
    rarity: 'RARE',
    year: '2025',
    href: 'https://github.com/your-handle', // TODO
    tint: '#b8ff3d',
  },
  {
    code: '04',
    title: 'PROJECT_04 · OPEN WORLD',
    summary: '占位项目简介：第四个位置可以放实验性项目、设计稿或正在做的事，同样标注清楚状态。',
    tags: ['Vite', 'Tailwind', 'Framer Motion'],
    rarity: 'RARE',
    year: '2024',
    href: 'https://github.com/your-handle', // TODO
    tint: '#ffc857',
  },
]

export const skills: Skill[] = [
  { slot: 'UI', name: 'TypeScript / React', level: 92 },
  { slot: 'FX', name: 'Tailwind / Motion', level: 86 },
  { slot: 'API', name: 'Node.js / Go', level: 78 },
  { slot: 'DB', name: 'PostgreSQL / Redis', level: 74 },
  { slot: 'CI', name: 'Docker / Actions', level: 68 },
  { slot: 'DES', name: 'Figma / 设计系统', level: 72 },
]

export const stats: Stat[] = [
  { label: 'FRONTEND', value: 92 },
  { label: 'BACKEND', value: 78 },
  { label: 'DEVOPS', value: 66 },
  { label: 'DESIGN', value: 72 },
]

export const traits = ['异步沟通', '细节控', '快速交付', '愿意写文档']
