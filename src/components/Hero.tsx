import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../content'
import { PixelAvatar } from './PixelAvatar'

export function PlayerCard() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-3 -z-10 bg-neon/10 blur-2xl" aria-hidden="true" />

      <div className="panel rotate-[-1.2deg] p-4 transition-transform duration-300 hover:rotate-0 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="hud-neon">PLAYER CARD</span>
          <span className="hud">01 / 01</span>
        </div>

        <div className="relative mt-4 overflow-hidden border border-line/80 bg-[#080b14]">
          <div className="grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
          <PixelAvatar className="avatar-float relative mx-auto h-40 w-40 p-2 sm:h-44 sm:w-44" />
          <span className="absolute left-2 top-2 font-pixel text-[8px] text-muted">ID: 0001</span>
          <span className="absolute bottom-2 right-2 font-pixel text-[8px] text-lime">READY</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-pixel text-[12px] text-ink">{site.name}</p>
            <p className="mt-2 text-[11px] text-muted">{site.handle}</p>
          </div>
          <span className="tag border-neon/40 text-neon">LV.{site.level}</span>
        </div>

        <p className="mt-3 border-t border-line/70 pt-3 text-[10px] uppercase tracking-[0.14em] text-muted">
          CLASS // <span className="text-ink">{site.role}</span>
        </p>

        <div className="mt-4 space-y-3">
          <Meter label="HP" value={100} color="#ff3ea5" />
          <Meter label="MP" value={78} color="#5ef2ff" />
          <Meter label="XP" value={64} color="#b8ff3d" />
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3">
          <span className="flex items-center gap-2 font-pixel text-[8px] text-muted">
            <span className="status-dot" aria-hidden="true" />
            {site.status}
          </span>
          <span className="font-pixel text-[8px] text-muted">{site.location}</span>
        </div>
      </div>
    </div>
  )
}

function Meter({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between font-pixel text-[8px] text-muted">
        <span>{label}</span>
        <span style={{ color }}>{String(value).padStart(3, '0')}</span>
      </div>
      <div className="mt-1.5 h-1.5 border border-line/70 bg-void/70 p-[1px]">
        <div className="h-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden pt-14">
      <div className="grid-surface absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-magenta/10 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 top-10 h-80 w-80 rounded-full bg-neon/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.12fr_0.88fr] lg:py-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="tag border-neon/40 text-neon">PLAYER_01</span>
            <span className="tag">PORTFOLIO 2026</span>
            <span className="tag">STATUS: {site.status}</span>
          </div>

          <h1
            data-text={site.name}
            className="glitch mt-6 font-pixel text-[clamp(1.45rem,5.4vw,3.35rem)] leading-[1.35] tracking-[0.02em] text-ink"
          >
            {site.name}
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="text-neon">{site.role}</span>
            <span className="text-line">//</span>
            <span>LV.{site.level}</span>
            <span className="text-line">//</span>
            <span>{site.location}</span>
          </p>

          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-[15px]">{site.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              VIEW MISSIONS
            </a>
            <a href="#contact" className="btn btn-ghost">
              START CO-OP
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-line/70 border-y border-line/60 py-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                <dt className="hud">{stat.label}</dt>
                <dd className="mt-2 font-pixel text-sm text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="relative"
        >
          <span className="absolute -top-6 right-0 hidden font-pixel text-[8px] tracking-[0.2em] text-muted sm:block">
            SECTOR 01 / ONLINE
          </span>
          <PlayerCard />
        </motion.div>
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
    <div className="marquee border-y border-line/60 bg-panel/40 py-3">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {TICKER.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-6 px-6 font-pixel text-[8px] uppercase tracking-[0.2em] text-muted"
              >
                {item}
                <span className="text-neon/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
