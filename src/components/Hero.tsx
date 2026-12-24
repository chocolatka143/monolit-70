import { useEffect, useRef } from 'react'
import { formatPrice, getFigurine, KNIGHT_ID } from '../data/figurines'
import { clamp, prefersReducedMotion } from '../lib/scroll'

type HeroProps = {
  onOpen: (id: string) => void
}

export function Hero({ onOpen }: HeroProps) {
  const runwayRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const knight = getFigurine(KNIGHT_ID)!

  useEffect(() => {
    const runway = runwayRef.current
    const stage = stageRef.current
    if (!runway || !stage) return

    let frame = 0
    const update = () => {
      frame = 0
      if (prefersReducedMotion()) {
        stage.style.setProperty('--p', '1')
        return
      }
      const rect = runway.getBoundingClientRect()
      const total = Math.max(1, runway.offsetHeight - window.innerHeight)
      const progress = clamp(-rect.top / total)
      stage.style.setProperty('--p', progress.toFixed(4))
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
  }, [])

  return (
    <section className="hero-runway" id="top" ref={runwayRef}>
      <div className="hero-stage" ref={stageRef}>
        <h1 className="hero-title">
          ИЗДЕЛИЕ <span>№1</span>
        </h1>
        <button
          className="knight-hit"
          type="button"
          onClick={() => onOpen(KNIGHT_ID)}
          aria-label="Открыть Рыцарь-хром"
        >
          <span className="knight-frame">
            <img src={knight.image} alt="Рыцарь-хром, изделие №1" />
          </span>
        </button>
        <div className="hero-caption">
          <p>РЫЦАРЬ-ХРОМ · 70 СМ · {formatPrice(knight.price70)}</p>
          <span>Нажми, чтобы открыть</span>
        </div>
      </div>
    </section>
  )
}
