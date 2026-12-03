import { useEffect, useLayoutEffect, useRef } from 'react'
import { binaryChars } from '../binary'
import { deck, site } from '../content'
import '../widgets/stack-deck.css'
import '../widgets/stack-deck.js'
import '../widgets/typewriter.css'
import '../widgets/typewriter.js'

// 连续字符流、不插行尾符，交给 .binary-field 的 break-all 铺满宽度：
// JetBrains Mono 在 11px 下字符宽 6.6px、行高 15.95px，5 万字符够铺到 3840 宽的首屏。
const BINARY = binaryChars(50000)

function BinaryField() {
  return (
    <div className="binary-field" aria-hidden="true">
      {BINARY}
    </div>
  )
}

// 卡面字段与 StackDeck 的 data-* 契约一致；玩家卡不进 site.json 的 deck，
// 它的身份字段就是 hero 本身，再存一份会有两处可编辑来源。
type CardFace = {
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

const playerFace: CardFace = {
  file: 'player_card.exe',
  id: '0001',
  badge: 'READY',
  name: site.name,
  handle: site.handle,
  class: site.role,
  level: String(site.level).padStart(2, '0'),
  statLabels: '',
  hp: 100,
  mp: 78,
  xp: 64,
  status: site.status,
  location: site.location,
  avatar: site.avatar,
}

function CardDeck() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const instance = window.StackDeck.init(el)
    return () => instance?.destroy()
  }, [])

  return (
    <div
      className="dk"
      ref={rootRef}
      data-label="玩家卡与云岫山门录 NPC 角色卡组"
      onContextMenu={(event) => event.preventDefault()}
    >
      {[playerFace, ...deck].map((face) => (
        <article
          key={face.id}
          className="dk-card"
          data-file={face.file}
          data-id={face.id}
          data-badge={face.badge}
          data-name={face.name}
          data-handle={face.handle}
          data-class={face.class}
          data-level={face.level}
          data-stat-labels={face.statLabels || undefined}
          data-hp={face.hp}
          data-mp={face.mp}
          data-xp={face.xp}
          data-status={face.status}
          data-location={face.location}
          data-avatar={face.avatar}
        />
      ))}
    </div>
  )
}

export function Hero() {
  const typeRef = useRef<HTMLSpanElement>(null)

  // mount() 会清空元素再逐字打印；用 useLayoutEffect 在浏览器绘制前接手，
  // 否则完整标语会先闪一帧再被重打一遍。
  useLayoutEffect(() => {
    const el = typeRef.current
    if (!el) return
    const instance = window.Typewriter.mount(el, { lines: [site.tagline], speed: 22 })
    return () => instance.destroy()
  }, [])

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/15">
      <BinaryField />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent"
        aria-hidden="true"
      />

      <div className="shell relative grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="tag border-white/60 text-white">PLAYER_01</span>
            <span className="tag">PORTFOLIO 2026</span>
            <span className="tag">STATUS: {site.status}</span>
          </div>

          <h1 className="display mt-7 text-[clamp(2.5rem,6.5vw,5.25rem)]">
            <span className="text-white/40" aria-hidden="true">
              {'< '}
            </span>
            {site.name}
            <span className="text-white/40" aria-hidden="true">
              {' />'}
            </span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-white/70">
            <span className="text-white">{site.role}</span>
            <span className="text-white/30" aria-hidden="true">
              //
            </span>
            <span>LV.{site.level}</span>
            <span className="text-white/30" aria-hidden="true">
              //
            </span>
            <span>{site.location}</span>
          </p>

          {/* 留一份 invisible 副本撑住段落高度，否则打字过程中下面的按钮会被一行行顶下去。
              副本必须和打字机层用同一套换行规则：.tw-text 是 white-space: pre-wrap，
              副本默认 normal 会把文案里的换行折成空格，段落就少撑一行，
              末尾那行会被 overflow-hidden 剪掉（CMS 里换行是常见写法）。 */}
          <p className="relative mt-6 max-w-xl overflow-hidden text-sm leading-7 whitespace-pre-line text-white/70 sm:text-base">
            <span aria-hidden="true" className="invisible">
              {site.tagline}
            </span>
            <span ref={typeRef} className="tw absolute inset-x-0 top-0">
              {site.tagline}
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-solid">
              VIEW MISSIONS
            </a>
            <a href="#contact" className="btn">
              START CO-OP
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 border-y border-white/20 py-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="border-l border-white/15 px-4 first:border-l-0 first:pl-0">
                <dt className="text-[9px] uppercase tracking-[0.2em] text-white/50">{stat.label}</dt>
                <dd className="display mt-1 text-2xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <span className="absolute -top-6 right-0 hidden text-[9px] uppercase tracking-[0.24em] text-white/40 sm:block">
            SECTOR 01 / ONLINE
          </span>
          <CardDeck />
        </div>
      </div>

      <Ticker />
    </section>
  )
}

const TICKER = [
  'OPEN FOR FREELANCE',
  'PIXEL PERFECT',
  'LOCALHOST:5173',
  'NO TEMPLATE ENERGY',
  'SHIPPED 12 QUESTS',
  '60 FPS OR NOTHING',
  'BUILT WITH VITE + REACT',
] as const

function Ticker() {
  return (
    <div className="marquee relative border-t border-white/20 bg-black py-3" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {TICKER.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-6 px-6 text-[10px] uppercase tracking-[0.24em] text-white/60"
              >
                {item}
                <span className="text-white/30">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
