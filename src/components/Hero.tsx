import { site } from '../content'

const BINARY = Array.from({ length: 120 }, (_, row) =>
  Array.from({ length: 110 }, (_, col) => ((row * 31 + col * 17 + row * col) % 3 === 0 ? '1' : '0')).join(
    '',
  ),
).join('\n')

function BinaryField() {
  return (
    <div className="binary-field" aria-hidden="true">
      {BINARY}
    </div>
  )
}

export function PlayerCard() {
  return (
    <div className="window">
      <div className="window-bar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="window-title">player_card.exe</span>
        <span className="shrink-0 text-[10px] font-bold">01 / 01</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="group relative overflow-hidden border-2 border-white bg-ash">
          <div className="grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
          <img
            src="/images/avatar.jpg"
            alt="Lu Xueqi 的头像"
            width={512}
            height={512}
            className="relative mx-auto h-40 w-40 object-cover grayscale transition duration-300 group-hover:grayscale-0 sm:h-44 sm:w-44"
          />
          <span className="absolute left-2 top-2 text-[9px] uppercase tracking-[0.2em] text-white/60">
            ID: 0001
          </span>
          <span className="absolute bottom-2 right-2 text-[9px] uppercase tracking-[0.2em] text-white">
            READY
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="display truncate text-3xl">{site.name}</p>
            <p className="mt-1 truncate text-[11px] text-white/60">{site.handle}</p>
          </div>
          <span className="tag shrink-0">LV.{site.level}</span>
        </div>

        <p className="mt-3 border-t border-white/15 pt-3 text-[10px] uppercase tracking-[0.16em] text-white/60">
          CLASS // <span className="text-white">{site.role}</span>
        </p>

        <div className="mt-4 space-y-3">
          <Meter label="HP" value={100} opacity={1} />
          <Meter label="MP" value={78} opacity={0.78} />
          <Meter label="XP" value={64} opacity={0.58} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
          <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-white/70">
            <span className="h-2 w-2 bg-white" aria-hidden="true" />
            {site.status}
          </span>
          <span className="truncate text-[9px] uppercase tracking-[0.18em] text-white/50">
            {site.location}
          </span>
        </div>
      </div>
    </div>
  )
}

function Meter({ label, value, opacity }: { label: string; value: number; opacity: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white/60">
        <span>{label}</span>
        <span className="text-white/80">{String(value).padStart(3, '0')}</span>
      </div>
      <div className="mt-1.5 h-2 border border-white/30 p-[2px]">
        <div
          className="h-full bg-white"
          style={{ width: `${value}%`, opacity }}
        />
      </div>
    </div>
  )
}

export function Hero() {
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

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">{site.tagline}</p>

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
          <PlayerCard />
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
