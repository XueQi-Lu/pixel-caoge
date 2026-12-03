import { useEffect, useRef, useState } from 'react'
import { netCard } from '../content'

type Status = 'idle' | 'loading' | 'ready' | 'failed'
type Row = { label: string; value: string }
type Readout = { ip: string; rows: Row[] }

// 接口按访客 IP 现查，本机实测 0.5s 到 1.4s，尾部长；挂住超过这个时间就掐掉，别一直卡在 querying。
const TIMEOUT_MS = 10000
const DASH = '--'
// 查询中先按就绪后同样的行数占位，值填进来时整块高度不跳。
const SKELETON: Row[] = [
  { label: 'geo', value: DASH },
  { label: 'asn', value: DASH },
  { label: 'isp', value: DASH },
  { label: 'time', value: DASH },
]

const str = (value: unknown): string =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : ''

const rec = (value: unknown): Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}

const hostOf = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/.*$/, '')

// 时区按访客自己的机器算，不靠接口返回：接口给的常是全国列表，本地这个才是当前真实偏移。
function localZone(): string {
  const name = str(Intl.DateTimeFormat().resolvedOptions().timeZone)
  const minutes = new Date().getTimezoneOffset()
  const sign = minutes <= 0 ? '+' : '-'
  const abs = Math.abs(minutes)
  const utc = `UTC${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`
  return [name, utc].filter(Boolean).join(' ')
}

// 出错时也回 200，所以只认 ip 字段存在；缺的项留 '--'，行数列数都不变。
function toReadout(json: unknown): Readout | null {
  const data = rec(json)
  if (data.success === false) return null
  const ip = str(data.ipAddress) || str(data.ip)
  if (ip === '') return null
  const geo = Array.from(
    new Set([str(data.cityName), str(data.regionName), str(data.countryName)].filter(Boolean)),
  ).join(' · ')
  const asnRaw = typeof data.asn === 'number' ? String(data.asn) : str(data.asn)
  return {
    ip,
    rows: [
      { label: 'geo', value: geo },
      { label: 'asn', value: /^\d+$/.test(asnRaw) ? `AS${asnRaw}` : asnRaw },
      {
        label: 'isp',
        value: str(data.asnOrganization) || str(data.organization) || str(data.isp),
      },
      { label: 'time', value: localZone() },
    ],
  }
}

export function NetCard() {
  const [status, setStatus] = useState<Status>('idle')
  const [readout, setReadout] = useState<Readout | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  // 组件卸载时掐掉没跑完的请求，别让回调落在已卸载的树上。
  useEffect(() => () => abortRef.current?.abort(), [])

  if (!netCard.enabled || netCard.endpoint === '') return null

  const load = () => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    setReadout(null)
    setStatus('loading')
    fetch(netCard.endpoint, { signal: controller.signal, referrerPolicy: 'no-referrer' })
      .then((res) => res.json())
      .then((json) => {
        const next = toReadout(json)
        if (next) {
          setReadout(next)
          setStatus('ready')
        } else {
          setStatus('failed')
        }
      })
      .catch(() => setStatus('failed'))
      .finally(() => clearTimeout(timer))
  }

  const showBox = status === 'loading' || status === 'ready'
  const canLoad = status === 'idle' || status === 'failed'
  const sourceLabel = netCard.provider !== '' ? netCard.provider : hostOf(netCard.href)

  return (
    <div className="window mt-5">
      <div className="window-bar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="window-title">{netCard.title}</span>
        <span className="shrink-0 text-[10px] font-bold">NET</span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-xs leading-6 text-white/70">{netCard.note}</p>

        {showBox && (
          <div className="mt-4 rounded border-2 border-white">
            <div className="border-b-2 border-white px-4 py-4">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">egress // ip</p>
              <p className="display mt-1 break-all text-2xl sm:text-3xl">
                {readout ? readout.ip : '··········'}
              </p>
            </div>
            <dl className="divide-y divide-white/15 px-4">
              {(readout ? readout.rows : SKELETON).map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-[9px] uppercase tracking-[0.2em] text-white/50">
                    {row.label}
                  </dt>
                  <dd className="text-right text-xs leading-5 text-white">
                    {row.value === '' ? DASH : row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {canLoad && (
            <button type="button" className="btn btn-solid" onClick={load}>
              {netCard.button}
            </button>
          )}

          <span className="text-[10px] uppercase tracking-[0.16em] text-white/60" role="status">
            {status === 'loading' && 'querying…'}
            {status === 'ready' && 'ready'}
            {status === 'failed' && 'failed // 接口没给数据'}
          </span>

          {status === 'ready' && netCard.href !== '' && (
            <a
              href={netCard.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-[0.16em] text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              {sourceLabel} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
