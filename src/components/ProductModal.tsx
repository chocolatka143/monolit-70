import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  exhibitLabel,
  formatPrice,
  heightLabel,
  priceFor,
  slidesFor,
  weightFor,
  type Figurine,
  type SizeId,
} from '../data/figurines'

type ProductModalProps = {
  figurine: Figurine
  size: SizeId
  favorite: boolean
  onSize: (size: SizeId) => void
  onFavorite: () => void
  onAdd: () => void
  onClose: () => void
}

export function ProductModal({
  figurine,
  size,
  favorite,
  onSize,
  onFavorite,
  onAdd,
  onClose,
}: ProductModalProps) {
  const slides = slidesFor(figurine)
  const galleryRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const indexRef = useRef(0)
  const [index, setIndex] = useState(0)
  const price = priceFor(figurine, size)

  useEffect(() => {
    indexRef.current = index
  }, [index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(indexRef.current + 1)
      if (event.key === 'ArrowLeft') go(indexRef.current - 1)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  function go(next: number) {
    const gallery = galleryRef.current
    if (!gallery) return
    const clamped = Math.max(0, Math.min(slides.length - 1, next))
    gallery.scrollTo({ left: clamped * gallery.clientWidth, behavior: 'smooth' })
    setIndex(clamped)
  }

  function syncIndex() {
    const gallery = galleryRef.current
    if (!gallery || gallery.clientWidth === 0) return
    setIndex(Math.round(gallery.scrollLeft / gallery.clientWidth))
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const gallery = galleryRef.current
    if (!gallery) return
    dragRef.current = { x: event.clientX, left: gallery.scrollLeft, moved: false }
    gallery.style.scrollSnapType = 'none'
    gallery.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    const gallery = galleryRef.current
    if (!drag || !gallery) return
    const delta = event.clientX - drag.x
    if (Math.abs(delta) > 4) drag.moved = true
    gallery.scrollLeft = drag.left - delta
  }

  function onPointerUp() {
    const drag = dragRef.current
    const gallery = galleryRef.current
    dragRef.current = null
    if (!drag || !gallery) return
    gallery.style.scrollSnapType = ''
    const next = Math.round(gallery.scrollLeft / gallery.clientWidth)
    go(next)
  }

  return (
    <div className="overlay center" onClick={onClose} role="presentation">
      <div
        className={`modal look-modal${figurine.id === '18' ? ' is-knight' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="gallery-shell">
          <div
            className="gallery"
            ref={galleryRef}
            onScroll={syncIndex}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {slides.map((slide) => (
              <figure className="gallery-slide" key={slide.id}>
                <img
                  src={slide.src}
                  alt={`${figurine.name}, ${slide.label}`}
                  style={{
                    objectPosition: slide.position,
                    transform: `scale(${slide.zoom})`,
                  }}
                  draggable={false}
                />
              </figure>
            ))}
          </div>
          <button className="gallery-nav prev" type="button" onClick={() => go(index - 1)} aria-label="Предыдущий ракурс">
            ‹
          </button>
          <button className="gallery-nav next" type="button" onClick={() => go(index + 1)} aria-label="Следующий ракурс">
            ›
          </button>
          <div className="gallery-count">
            {index + 1} / {slides.length}
          </div>
          <div className="gallery-dots" aria-hidden="true">
            {slides.map((slide, slideIndex) => (
              <span key={slide.id} className={slideIndex === index ? 'on' : ''} />
            ))}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-top">
            <div>
              <span className="exhibit-no">{exhibitLabel(figurine.id)}</span>
              <h2 id="product-title">{figurine.name}</h2>
            </div>
            <button className="icon-btn" type="button" onClick={onClose} aria-label="Закрыть">
              ×
            </button>
          </div>

          <div className="view-tabs" role="tablist" aria-label="Ракурсы">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                className={slideIndex === index ? 'active' : ''}
                type="button"
                role="tab"
                aria-selected={slideIndex === index}
                onClick={() => go(slideIndex)}
              >
                {slide.label}
              </button>
            ))}
          </div>

          <p className="lead" style={{ marginTop: 0 }}>
            {figurine.description}
          </p>

          <div className="size-row" role="group" aria-label="Размер">
            <button className={size === '70' ? 'active' : ''} type="button" onClick={() => onSize('70')}>
              70 см
            </button>
            <button className={size === '45' ? 'active' : ''} type="button" onClick={() => onSize('45')}>
              45 см
            </button>
          </div>

          <div className="price-lg">{formatPrice(price)}</div>

          <div className="spec-grid">
            <div>
              <span>ВЫСОТА</span>
              <b>{heightLabel(size)}</b>
            </div>
            <div>
              <span>ВЕС</span>
              <b>{weightFor(figurine, size)}</b>
            </div>
            <div>
              <span>МАТЕРИАЛ</span>
              <b>{figurine.material}</b>
            </div>
            <div>
              <span>ДОРАБОТКА</span>
              <b>{figurine.finish}</b>
            </div>
            <div>
              <span>СРОК</span>
              <b>5–10 дней</b>
            </div>
            <div>
              <span>ТИРАЖ</span>
              <b>{figurine.edition}</b>
            </div>
          </div>

          <div className="modal-actions">
            <button className="pill fav" type="button" onClick={onFavorite} aria-pressed={favorite}>
              {favorite ? '♥ В избранном' : '♡ В избранное'}
            </button>
            <button className="buy" type="button" onClick={onAdd}>
              ДОБАВИТЬ В КОРЗИНУ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
