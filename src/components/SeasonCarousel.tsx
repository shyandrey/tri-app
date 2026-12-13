import { useLayoutEffect, useRef } from 'react'

type Props = { seasons: number[]; season: number; onSelect: (year: number) => void }

export default function SeasonCarousel({ seasons, season, onSelect }: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const choose = useRef(onSelect)
  const navigate = useRef<(year: number, focus?: boolean) => void>(() => {})
  const yearsKey = [...new Set(seasons)].sort((a, b) => a - b).join(',')

  useLayoutEffect(() => { choose.current = onSelect }, [onSelect])
  useLayoutEffect(() => {
    const node = viewport.current
    if (!node) return
    const buttons = Array.from(node.querySelectorAll<HTMLButtonElement>('button[data-year]'))
    let timer: ReturnType<typeof setTimeout> | undefined
    let intentional = false
    let dragging = false
    let target: HTMLButtonElement | undefined
    const center = (button: HTMLButtonElement) => button.offsetLeft + button.offsetWidth / 2 - node.clientWidth / 2
    const nearest = () => buttons.reduce<HTMLButtonElement | undefined>((best, b) =>
      !best || Math.abs(center(b) - node.scrollLeft) < Math.abs(center(best) - node.scrollLeft) ? b : best, undefined)
    const settle = (quiet = false) => {
      clearTimeout(timer)
      if (!intentional || dragging) return
      const button = nearest()
      // Do not commit intermediate snap points during a click/keyboard animation.
      if (!button) return
      if (!quiet && target && Math.abs(center(target) - node.scrollLeft) > 2) {
        scrolling()
        return
      }
      intentional = false
      target = undefined
      // After inactivity, reconcile the actual position even if a smooth target was interrupted.
      node.scrollTo({ left: center(button), behavior: 'instant' })
      const year = Number(button.dataset.year)
      if (year !== season) choose.current(year)
    }
    const scrolling = () => {
      clearTimeout(timer)
      timer = setTimeout(() => settle(true), 160) // bounded fallback for browsers without scrollend
    }
    const begin = () => { intentional = true; target = undefined }
    const down = () => { begin(); dragging = true }
    const up = () => { dragging = false; scrolling() }
    const align = () => {
      intentional = false
      target = undefined
      clearTimeout(timer)
      const button = buttons.find(b => Number(b.dataset.year) === season)
      if (button) node.scrollTo({ left: center(button), behavior: 'instant' })
    }
    navigate.current = (year, focus = false) => {
      const button = buttons.find(b => Number(b.dataset.year) === year)
      if (!button) return
      intentional = true
      target = button
      if (focus) button.focus({ preventScroll: true })
      node.scrollTo({ left: center(button), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      scrolling()
    }
    const ended = () => settle()
    node.addEventListener('scroll', scrolling, { passive: true })
    node.addEventListener('scrollend', ended)
    node.addEventListener('wheel', begin, { passive: true })
    node.addEventListener('pointerdown', down, { passive: true })
    // Touch scrolling can cancel pointer events; scrollend still supplies final alignment.
    node.addEventListener('pointercancel', up, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    align()
    let width = node.clientWidth
    const observer = new ResizeObserver(() => {
      if (node.clientWidth !== width) { width = node.clientWidth; align() }
    })
    observer.observe(node)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      node.removeEventListener('scroll', scrolling)
      node.removeEventListener('scrollend', ended)
      node.removeEventListener('wheel', begin)
      node.removeEventListener('pointerdown', down)
      node.removeEventListener('pointercancel', up)
      window.removeEventListener('pointerup', up)
      navigate.current = () => {}
    }
  }, [season, yearsKey])

  const years = yearsKey ? yearsKey.split(',').map(Number) : []
  const available = years.includes(season)
  return (
    <div className="calendar-season-carousel" role="group" aria-label="Сезон">
      <div className="calendar-season-caption" role="status" aria-live="polite" aria-atomic="true">
        <span>Сезон</span><span className="sr-only"> {season}</span>
      </div>
      {!available && <div className="calendar-season-placeholder">
        {season}
        {years.length > 0 && <small className="calendar-season-unavailable">Сезон пока недоступен</small>}
      </div>}
      {years.length > 0 && (
        <div className="calendar-season-track" ref={viewport}>
          {years.map((year, index) => (
            <button type="button" key={year} data-year={year} aria-label={`Сезон ${year}`} aria-pressed={year === season}
              tabIndex={year === season || (!available && index === 0) ? 0 : -1}
              onClick={() => navigate.current(year)}
              onKeyDown={event => {
                const next = event.key === 'ArrowLeft' ? Math.max(0, index - 1)
                  : event.key === 'ArrowRight' ? Math.min(years.length - 1, index + 1)
                    : event.key === 'Home' ? 0 : event.key === 'End' ? years.length - 1 : undefined
                if (next !== undefined) { event.preventDefault(); navigate.current(years[next], true) }
              }}>{year}</button>
          ))}
        </div>
      )}
    </div>
  )
}
