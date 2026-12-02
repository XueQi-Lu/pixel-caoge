// src/widgets/*.js 是上游发布的 IIFE，只往 window 上挂 API，本身没有类型。
type WidgetCommand = {
  label: string
  hint?: string
  target?: string
  action?: string
}

type WidgetHandle = {
  update(): void
  destroy(): void
}

type PaletteHandle = {
  open(): void
  close(): void
  destroy(): void
}

type TypewriterHandle = {
  next(): void
  destroy(): void
}

type DeckHandle = {
  next(): void
  prev(): void
  goTo(index: number): void
  destroy(): void
}

declare global {
  interface Window {
    CommandPalette: {
      init(options?: { email?: string; items?: WidgetCommand[] }): PaletteHandle
    }
    ScrollProgress: {
      init(options?: { label?: string }): WidgetHandle
    }
    StackDeck: {
      // 容器里没有 .dk-card 时返回 null，调用方要允许拿不到句柄。
      init(el: HTMLElement): DeckHandle | null
    }
    Typewriter: {
      mount(
        el: HTMLElement,
        options?: { lines?: string[]; speed?: number; pause?: number; erase?: number; loop?: boolean },
      ): TypewriterHandle
    }
  }
}

export {}
