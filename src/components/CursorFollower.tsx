import { useEffect, useRef } from 'react'

const interactive =
  'a, button, summary, label, [role="tab"], [role="radio"], [data-slot="hover-card-trigger"]'

// Elements with a hover effect of their own: the ring steps aside and only the dot stays.
const ownHover = [
  '.link-underline',
  ':has(> .grow-line)',
  '.prose a',
  '.workmap a',
  '.writing-row',
  '[data-cursor="dot"]',
  'button',
  '.btn',
  '[data-slot="button"]',
  '[role="tab"]',
  '[role="radio"]',
  'summary',
  'label',
].join(', ')

const ring = 28
const bigRing = 56
const ease = 0.2

type Box = { x: number; y: number; w: number; h: number; r: number }

export function CursorFollower() {
  const el = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = el.current
    const point = dot.current
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!node || !point || !fine || reduce) return
    const root = document.documentElement
    root.dataset.cursor = 'custom'

    // Popups live in the browser's top layer, above any z-index; the cursor joins it and re-raises itself whenever a popup opens.
    const layered = 'showPopover' in node
    const raise = () => {
      if (!layered) return
      for (const part of [node, point]) {
        if (part.matches(':popover-open')) part.hidePopover()
        part.showPopover()
      }
    }
    if (layered) {
      node.popover = 'manual'
      point.popover = 'manual'
      raise()
    }
    const onToggle = (e: Event) => {
      const t = e.target
      if (t !== node && t !== point && (e as ToggleEvent).newState === 'open')
        raise()
    }
    document.addEventListener('toggle', onToggle, true)

    const pointer = { x: -100, y: -100 }
    let hovered: Element | null = null
    let visible = false
    const current: Box = { x: -100, y: -100, w: ring, h: ring, r: ring / 2 }
    let frame = 0

    const target = (): { box: Box; mode: string } => {
      if (hovered && hovered.isConnected) {
        const rect = hovered.getBoundingClientRect()
        if (hovered.matches(ownHover)) {
          return {
            mode: 'link',
            box: { x: pointer.x - 3, y: pointer.y - 3, w: 6, h: 6, r: 3 },
          }
        }
        if (rect.height <= 64) {
          return {
            mode: 'underline',
            box: {
              x: rect.left,
              y: rect.bottom + 4,
              w: rect.width,
              h: hovered.matches('[data-cursor="thin"]') ? 1.5 : 3,
              r: 2,
            },
          }
        }
        return {
          mode: 'grow',
          box: {
            x: pointer.x - bigRing / 2,
            y: pointer.y - bigRing / 2,
            w: bigRing,
            h: bigRing,
            r: bigRing / 2,
          },
        }
      }
      return {
        mode: 'ring',
        box: {
          x: pointer.x - ring / 2,
          y: pointer.y - ring / 2,
          w: ring,
          h: ring,
          r: ring / 2,
        },
      }
    }

    let moved = false
    const onAccent = () => {
      let under = document.elementFromPoint(pointer.x, pointer.y)
      while (under) {
        const bg = getComputedStyle(under).backgroundColor
        const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(bg)
        const alpha = m?.[4] ? Number(m[4]) : 1
        if (m && alpha > 0.5) {
          const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])]
          return r > 200 && g > 50 && g < 140 && b < 90
        }
        under = under.parentElement
      }
      return false
    }

    const tick = () => {
      if (moved) {
        moved = false
        const contrast = onAccent() ? 'dark' : 'light'
        node.dataset.contrast = contrast
        point.dataset.contrast = contrast
      }
      const { box, mode } = target()
      current.x += (box.x - current.x) * ease
      current.y += (box.y - current.y) * ease
      current.w += (box.w - current.w) * ease
      current.h += (box.h - current.h) * ease
      current.r += (box.r - current.r) * ease
      node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      node.style.width = `${current.w}px`
      node.style.height = `${current.h}px`
      node.style.borderRadius = `${current.r}px`
      node.dataset.mode = mode
      point.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
      frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.x = e.clientX
      pointer.y = e.clientY
      moved = true
      if (!visible) {
        visible = true
        current.x = pointer.x - ring / 2
        current.y = pointer.y - ring / 2
        node.dataset.visible = ''
        point.dataset.visible = ''
      }
    }
    const onOver = (e: PointerEvent) => {
      hovered = (e.target as Element | null)?.closest(interactive) ?? null
    }
    const onLeave = () => {
      visible = false
      hovered = null
      delete node.dataset.visible
      delete point.dataset.visible
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('toggle', onToggle, true)
      if (layered) {
        node.hidePopover()
        point.hidePopover()
      }
      delete root.dataset.cursor
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <div ref={el} aria-hidden="true" className="cursor-follower" />
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
    </>
  )
}
