import { useEffect } from 'react'
import {
  CATEGORY_LABEL,
  KNIGHT_VIEWS,
  formatPrice,
  heightLabel,
  priceFor,
  weightFor,
  type Figurine,
  type KnightViewId,
  type SizeId,
} from '../data/figurines'

type ProductModalProps = {
  figurine: Figurine
  size: SizeId
  view: KnightViewId
  favorite: boolean
  onSize: (size: SizeId) => void
  onView: (view: KnightViewId) => void
  onFavorite: () => void
  onAdd: () => void
  onClose: () => void
}

export function ProductModal({
  figurine,
  size,
  view,
  favorite,
  onSize,
  onView,
  onFavorite,
  onAdd,
  onClose,
}: ProductModalProps) {
  const isKnight = figurine.id === '18'
  const activeView = KNIGHT_VIEWS.find((item) => item.id === view) ?? KNIGHT_VIEWS[0]
  const image = isKnight ? activeView.src : figurine.image
  const price = priceFor(figurine, size)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="overlay center" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-photo">
          <img src={image} alt={`${figurine.name}, ${isKnight ? activeView.label : 'студия'}`} />
        </div>
        <div className="modal-body">
          <div className="modal-top">
            <div>
              <div className="eyebrow">
                #{figurine.id} · {CATEGORY_LABEL[figurine.category]}
              </div>
              <h2 id="product-title">{figurine.name}</h2>
            </div>
            <button className="icon-btn" type="button" onClick={onClose} aria-label="Закрыть">
              ×
            </button>
          </div>
          <p className="lead" style={{ marginTop: 0 }}>
            {figurine.description}
          </p>
          {isKnight ? (
            <div className="view-tabs" role="tablist" aria-label="Ракурсы Рыцаря-хром">
              {KNIGHT_VIEWS.map((item) => (
                <button
                  key={item.id}
                  className={view === item.id ? 'active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={view === item.id}
                  onClick={() => onView(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
          <div className="size-row" role="group" aria-label="Размер">
            <button className={size === '70' ? 'active' : ''} type="button" onClick={() => onSize('70')}>
              70 см — флагман
            </button>
            <button className={size === '45' ? 'active' : ''} type="button" onClick={() => onSize('45')}>
              45 см — компакт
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
            <button className="add" type="button" onClick={onAdd}>
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
