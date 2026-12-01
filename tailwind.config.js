/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#06070c',
        panel: '#0c101b',
        panel2: '#111524',
        line: '#243052',
        ink: '#e8efff',
        muted: '#8b9ac4',
        neon: '#5ef2ff',
        magenta: '#ff3ea5',
        lime: '#b8ff3d',
        amber: '#ffc857',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'ui-monospace', 'monospace'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(94,242,255,.35), 0 0 28px -8px rgba(94,242,255,.5)',
        'neon-strong': '0 0 0 1px rgba(94,242,255,.6), 0 0 42px -6px rgba(94,242,255,.55)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'dot-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(184,255,61,.55)' },
          '50%': { boxShadow: '0 0 0 5px rgba(184,255,61,0)' },
        },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'dot-pulse': 'dot-pulse 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
