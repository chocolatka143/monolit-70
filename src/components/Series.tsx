import { useEffect, useRef } from 'react'
import {
  SERIES_FIGURINES,
  SERIES_FILTERS,
  exhibitNumber,
  formatPrice,
  type CategoryId,
} from '../data/figurines'
import { clamp, prefersReducedMotion } from '../lib/scroll'

type SeriesProps = {
  category: CategoryId | 'all'
  favoritesOnly: boolean
  favorites: string[]
  onCategory: (id: CategoryId | 'all') => void
  onOpen: (id: string) => void
}

export function Series({ category, favoritesOnly, favorites, onCategory, onOpen }: SeriesProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)

  const visible = SERIES_FIGURINES.filter((item) => {
    if (favoritesOnly && !favorites.includes(item.id)) return false
    if (category !== 'all' && item.category !== category) return false
    return true
  })

  useEffect(() => {
    const section = sectionRef.current
    const dock = dockRef.current
    if (!section || !dock) return

    let frame = 0
    const update = () => {
      frame = 0
      if (prefersReducedMotion()) {
        dock.style.setProperty('--s', '1')
      } else {
        const rect = section.getBoundingClientRect()
        const progress = clamp(-rect.top / Math.max(1, window.innerHeight * 0.72))
        dock.style.setProperty('--s', progress.toFixed(4))
      }

      section.querySelectorAll<HTMLElement>('.exhibit').forEach((exhibit) => {
        const rect = exhibit.getBoundingClientRect()
        const progress = clamp((window.innerHeight * 0.92 - rect.top) / (window.innerHeight * 0.55))
        exhibit.style.setProperty('--e', progress.toFixed(4))
      })
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [visible.length, category, favoritesOnly])

  return (
    <section className="series" id="series" ref={sectionRef}>
      <div className="series-dock" ref={dockRef}>
        <h2 className="series-title">СЕРИЯ 2</h2>
        <div className="jump-strip" role="tablist" aria-label="Категории серии 2">
          {SERIES_FILTERS.map((item) => {
            const count =
              item.id === 'all'
                ? SERIES_FIGURINES.length
                : SERIES_FIGURINES.filter((figurine) => figurine.category === item.id).length
            const active = category === item.id
            return (
              <button
                key={item.id}
                className={`jump${active ? ' active' : ''}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategory(item.id)}
              >
                {item.label}
                {item.id === 'all' ? ` · ${count}` : ''}
              </button>
            )
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="series-empty">
          {favoritesOnly
            ? 'В серии 2 нет отмеченных фигурок. Изделие №1 остаётся на первом экране.'
            : 'В этой подборке пока нет фигурок. Снимите фильтр или отметьте избранное.'}
        </p>
      ) : (
        visible.map((item) => (
          <article className="exhibit" key={item.id}>
            <button className="exhibit-hit" type="button" onClick={() => onOpen(item.id)}>
              <span className="exhibit-photo">
                <img src={item.image} alt={item.name} />
              </span>
              <span className="exhibit-copy">
                <span className="exhibit-no">№{exhibitNumber(item.id)}</span>
                <span className="exhibit-name">{item.name}</span>
                <span className="exhibit-meta">
                  <span>70 СМ</span>
                  <span>{formatPrice(item.price70)}</span>
                </span>
                <span className="exhibit-cue">Открыть ракурсы →</span>
              </span>
            </button>
          </article>
        ))
      )}
    </section>
  )
}
