const ROWS = [
  '................',
  '....DDDDDDDD....',
  '...DDDDDDDDDD...',
  '..DDDDDDDDDDDD..',
  '..DDVVVVVVVVDD..',
  '..DDVCCCCCCVDD..',
  '..DDVVVVVVVVDD..',
  '..DDDDDDDDDDDD..',
  '...DDDDDDDDDD...',
  '....DDDDDDDD....',
  '...MMMMMMMMMM...',
  '..MMMMMMMMMMMM..',
  '.MMMMPMMMMMMMMM.',
  '.MMMMMMMMMMMMMM.',
  '...MMMMMMMMMM...',
  '................',
] as const

const COLORS: Record<string, string> = {
  D: '#f2f2f2',
  V: '#000000',
  C: '#ffffff',
  M: '#a3a3a3',
  P: '#ffffff',
}

/** 纯手绘的 16×16 像素头像占位，单色配色，不依赖任何图片资源。 */
export function PixelAvatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="16" height="16" fill="#0a0a0a" />
      {ROWS.map((row, y) =>
        Array.from(row).map((char, x) => {
          if (char === '.') return null
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[char]} />
        }),
      )}
    </svg>
  )
}
