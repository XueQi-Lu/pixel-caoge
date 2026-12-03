import { useEffect, useState } from 'react'
import { netCard } from '../content'

type Status = 'idle' | 'loading' | 'ready' | 'failed'

// 卡片是第三方按访客自己的出口 IP 现场画的 SVG，默认一次请求都不发；点一下才加载。
// 560×200 是上游 SVG 的固有尺寸：窄屏下按原尺寸横向滚动，缩到 300px 宽时卡里的小字读不了。
const CARD_MIN_WIDTH = 560
// 上游没有 CDN，冷启动实测 TTFB 到 3.3s；挂住超过这个时间就当它没响应，别一直卡在 requesting。
const TIMEOUT_MS = 10000

const hostOf = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/.*$/, '')

export function NetCard() {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status !== 'loading') return
    const timer = setTimeout(() => setStatus('failed'), TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [status])

  if (!netCard.enabled || netCard.src === '') return null

  const showBox = status === 'loading' || status === 'ready'
  // 加载成功后不再给「重新加载」：同一个 src 挂在已存在的 <img> 上不会再发请求，点了只会卡在 requesting。
  const canLoad = status === 'idle' || status === 'failed'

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
          <div
            className="mt-4 overflow-x-auto border-2 border-white bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            tabIndex={0}
            aria-label="网络信息卡片：窄屏时可左右滚动看全"
          >
            <div className="relative" style={{ minWidth: CARD_MIN_WIDTH }}>
              <img
                src={netCard.src}
                alt="按你当前出口 IP 生成的网络信息卡片"
                width={CARD_MIN_WIDTH}
                height={200}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onLoad={() => setStatus('ready')}
                onError={() => setStatus('failed')}
                className={`block h-auto w-full transition-opacity duration-200 ${
                  status === 'ready' ? 'opacity-100' : 'opacity-0'
                }`}
              />
              {status === 'loading' && (
                <span className="absolute inset-0 grid place-items-center text-[10px] uppercase tracking-[0.2em] text-white/60">
                  <span className="caret">requesting</span>
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {canLoad && (
            <button type="button" className="btn btn-solid" onClick={() => setStatus('loading')}>
              {netCard.button}
            </button>
          )}

          <span className="text-[10px] uppercase tracking-[0.16em] text-white/60" role="status">
            {status === 'loading' && 'requesting…'}
            {status === 'ready' && 'loaded'}
            {status === 'failed' && 'failed // 第三方没响应'}
          </span>

          {showBox && (
            <span className="text-[10px] tracking-[0.16em] text-white/60 sm:hidden">
              ← 左右滑动看全卡 →
            </span>
          )}

          {status === 'ready' && netCard.href !== '' && (
            <a
              href={netCard.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-[0.16em] text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              {hostOf(netCard.href)} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
