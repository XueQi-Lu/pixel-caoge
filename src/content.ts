import siteJson from '../content/site.json'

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

export type HeroStat = {
  label: string
  value: string
}

// 卡组里除玩家卡以外的角色卡，字段名与 StackDeck 的 data-* 契约一一对应。
export type DeckCard = {
  file: string
  id: string
  badge: string
  name: string
  handle: string
  class: string
  level: string
  statLabels: string
  hp: number
  mp: number
  xp: number
  status: string
  location: string
  avatar: string
}

export type Fact = {
  label: string
  value: string
}

export type QuestStep = {
  text: string
  done: boolean
}

export type Quest = {
  title: string
  detail: string
  progress: number
  steps: QuestStep[]
}

export type Seo = {
  title: string
  description: string
  domain: string
  ogImage: string
}

export type Hero = {
  name: string
  handle: string
  role: string
  level: number
  location: string
  status: string
  tagline: string
  avatar: string
  stats: HeroStat[]
}

export type About = {
  paragraphs: string[]
  facts: Fact[]
  quest: Quest
}

export type Loadout = {
  skills: Skill[]
  stats: Stat[]
  traits: string[]
  note: string
}

export type Contact = {
  email: string
  blurb: string
  socials: Social[]
}

// 网络信息由第三方按访客自己的出口 IP 现场返回，默认不请求，所以开关和接口都留在内容里。
export type NetCard = {
  enabled: boolean
  title: string
  note: string
  button: string
  provider: string
  endpoint: string
  href: string
}

// 日志页是构建期从 content/posts/*.md 静态生成的，这里只放页面上的说明文字。
export type Log = {
  enabled: boolean
  kicker: string
  title: string
  windowTitle: string
  note: string
  emptyNote: string
  readLabel: string
  backLog: string
  backHome: string
}

export type Badge = {
  top: string
  sub: string
  href: string
  label: string
  icon: string
  pattern: string
}

export type Footer = {
  copyright: string
  note: string
  tech: string
  backToTop: string
  badges: Badge[]
}

export type Site = Hero & {
  email: string
  blurb: string
  socials: Social[]
}

export type SiteContent = {
  seo: Seo
  hero: Hero
  about: About
  projects: Project[]
  deck: DeckCard[]
  projectsNote: string
  loadout: Loadout
  contact: Contact
  netCard: NetCard
  log: Log
  footer: Footer
}

const asRecord = (value: unknown): Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}

const asList = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

const asText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback

const asTextList = (value: unknown): string[] =>
  asList(value).filter((item): item is string => typeof item === 'string')

const asNumber = (value: unknown, fallback = 0): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback

const asInt = (value: unknown, fallback = 0): number => Math.round(asNumber(value, fallback))

const asPercent = (value: unknown, fallback = 0): number =>
  Math.min(100, Math.max(0, asInt(value, fallback)))

const asBoolean = (value: unknown, fallback = false): boolean =>
  typeof value === 'boolean' ? value : fallback

// CMS 能改的外部 URL 只认 http(s)，别让 javascript: / data: 混进 fetch 目标和 a href。
const asHttpUrl = (value: unknown): string => {
  const text = asText(value).trim()
  return /^https?:\/\//i.test(text) ? text : ''
}

// Pages CMS 的图片字段可能把仓库路径（public/images/x.png）而不是站点 URL 写回 JSON。
const asAsset = (value: unknown, fallback: string): string => {
  const text = asText(value).trim()
  return text === '' ? fallback : text.replace(/^\/?public\//, '/')
}

// 徽章的图标与纹理只认组件支持的几个取值，写错就退回组件默认样式。
const asBadgeIcon = (value: unknown): string => {
  const text = asText(value)
  return text === 'stripes' || text === 'block' ? text : ''
}
const asBadgePattern = (value: unknown): string => {
  const text = asText(value)
  return text === 'grid' || text === 'scan' ? text : ''
}

const raw = siteJson as unknown
const root = asRecord(raw)

const rawSeo = asRecord(root.seo)
const rawHero = asRecord(root.hero)
const rawAbout = asRecord(root.about)
const rawQuest = asRecord(rawAbout.quest)
const rawLoadout = asRecord(root.loadout)
const rawContact = asRecord(root.contact)
const rawNetCard = asRecord(root.netCard)
const rawLog = asRecord(root.log)
const rawFooter = asRecord(root.footer)

const heroName = asText(rawHero.name, 'YOUR NAME')
const domain = asText(rawSeo.domain, 'https://your-domain.example').replace(/\/+$/, '')
const ogImage = asAsset(rawSeo.ogImage, '/images/og.png')

const socials: Social[] = asList(rawContact.socials)
  .map((item) => {
    const social = asRecord(item)
    return {
      label: asText(social.label),
      value: asText(social.value),
      href: asText(social.href),
    }
  })
  .filter((social) => social.href !== '')

const heroStats: HeroStat[] = asList(rawHero.stats)
  .map((item) => {
    const stat = asRecord(item)
    return { label: asText(stat.label), value: asText(stat.value) }
  })
  .filter((stat) => stat.label !== '' || stat.value !== '')

// 首屏卡组：玩家卡由 hero 自身字段拼出来，deck 只存其余角色卡，避免同一个身份有两处可编辑来源。
const deckCards: DeckCard[] = asList(root.deck)
  .map((item) => {
    const card = asRecord(item)
    return {
      file: asText(card.file, 'npc_card.exe'),
      id: asText(card.id),
      badge: asText(card.badge, '可交谈'),
      name: asText(card.name),
      handle: asText(card.handle),
      class: asText(card.class),
      level: asText(card.level, '01'),
      statLabels: asText(card.statLabels),
      hp: asPercent(card.hp),
      mp: asPercent(card.mp),
      xp: asPercent(card.xp),
      status: asText(card.status),
      location: asText(card.location),
      avatar: asAsset(card.avatar, ''),
    }
  })
  .filter((card) => card.name !== '')

const facts: Fact[] = asList(rawAbout.facts)
  .map((item) => {
    const fact = asRecord(item)
    return { label: asText(fact.label), value: asText(fact.value) }
  })
  .filter((fact) => fact.label !== '' || fact.value !== '')

const questSteps: QuestStep[] = asList(rawQuest.steps)
  .map((item) => {
    const step = asRecord(item)
    return { text: asText(step.text), done: asBoolean(step.done) }
  })
  .filter((step) => step.text !== '')

const projectList: Project[] = asList(root.projects)
  .map((item) => {
    const project = asRecord(item)
    return {
      code: asText(project.code),
      title: asText(project.title),
      summary: asText(project.summary),
      tags: asTextList(project.tags),
      rarity: asText(project.rarity),
      year: asText(project.year),
      href: asText(project.href),
    }
  })
  .filter((project) => project.title !== '' || project.summary !== '')

const skillList: Skill[] = asList(rawLoadout.skills)
  .map((item) => {
    const skill = asRecord(item)
    return {
      slot: asText(skill.slot),
      name: asText(skill.name),
      level: asPercent(skill.level),
    }
  })
  .filter((skill) => skill.slot !== '' || skill.name !== '')

const loadoutStats: Stat[] = asList(rawLoadout.stats)
  .map((item) => {
    const stat = asRecord(item)
    return { label: asText(stat.label), value: asPercent(stat.value) }
  })
  .filter((stat) => stat.label !== '')

const traitList = asTextList(rawLoadout.traits).filter((trait) => trait !== '')

export const seo: Seo = {
  title: asText(rawSeo.title, `${heroName} // PORTFOLIO`),
  description: asText(rawSeo.description),
  domain,
  ogImage,
}

export const hero: Hero = {
  name: heroName,
  handle: asText(rawHero.handle),
  role: asText(rawHero.role),
  level: Math.max(0, asInt(rawHero.level)),
  location: asText(rawHero.location),
  status: asText(rawHero.status),
  tagline: asText(rawHero.tagline),
  avatar: asAsset(rawHero.avatar, '/images/avatar.jpg'),
  stats: heroStats,
}

export const about: About = {
  paragraphs: asTextList(rawAbout.paragraphs).filter((paragraph) => paragraph !== ''),
  facts,
  quest: {
    title: asText(rawQuest.title),
    detail: asText(rawQuest.detail),
    progress: asPercent(rawQuest.progress),
    steps: questSteps,
  },
}

export const projects: Project[] = projectList
export const deck: DeckCard[] = deckCards
export const projectsNote: string = asText(root.projectsNote)

export const loadout: Loadout = {
  skills: skillList,
  stats: loadoutStats,
  traits: traitList,
  note: asText(rawLoadout.note),
}

export const contact: Contact = {
  email: asText(rawContact.email),
  blurb: asText(rawContact.blurb),
  socials,
}

export const netCard: NetCard = {
  enabled: asBoolean(rawNetCard.enabled, false),
  title: asText(rawNetCard.title, 'net --ip-card'),
  note: asText(rawNetCard.note),
  button: asText(rawNetCard.button, 'LOAD ▸'),
  provider: asText(rawNetCard.provider),
  endpoint: asHttpUrl(rawNetCard.endpoint),
  href: asHttpUrl(rawNetCard.href),
}

export const log: Log = {
  enabled: asBoolean(rawLog.enabled, false),
  kicker: asText(rawLog.kicker, '~/log'),
  title: asText(rawLog.title, 'LOG'),
  windowTitle: asText(rawLog.windowTitle, 'log --index'),
  note: asText(rawLog.note),
  emptyNote: asText(rawLog.emptyNote),
  readLabel: asText(rawLog.readLabel, 'MIN READ'),
  backLog: asText(rawLog.backLog, '← LOG'),
  backHome: asText(rawLog.backHome, '← HOME'),
}

const footerBadges: Badge[] = asList(rawFooter.badges)
  .map((item) => {
    const badge = asRecord(item)
    return {
      top: asText(badge.top),
      sub: asText(badge.sub),
      href: asText(badge.href),
      label: asText(badge.label),
      icon: asBadgeIcon(badge.icon),
      pattern: asBadgePattern(badge.pattern),
    }
  })
  .filter((badge) => badge.href !== '' && (badge.top !== '' || badge.sub !== ''))

export const footer: Footer = {
  copyright: asText(rawFooter.copyright, `© 2026 ${heroName}`),
  note: asText(rawFooter.note, 'PRESS START TO BUILD'),
  tech: asText(rawFooter.tech, 'VITE + REACT + TAILWIND'),
  backToTop: asText(rawFooter.backToTop, 'BACK TO TOP ↑'),
  badges: footerBadges,
}

export const content: SiteContent = {
  seo,
  hero,
  about,
  projects: projectList,
  deck: deckCards,
  projectsNote,
  loadout,
  contact,
  netCard,
  log,
  footer,
}

export const site: Site = {
  ...hero,
  email: contact.email,
  blurb: contact.blurb,
  socials: contact.socials,
}

export const skills = loadout.skills
export const stats = loadout.stats
export const traits = loadout.traits
