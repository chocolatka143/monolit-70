import { formatPrice, getFigurine } from '../data/figurines'

type HeroProps = {
  onCatalog: () => void
  onKnightAngles: () => void
  onOpen: (id: string) => void
}

const PREVIEWS = ['01', '05', '16'] as const

export function Hero({ onCatalog, onKnightAngles, onOpen }: HeroProps) {
  const knight = getFigurine('18')!

  return (
    <section className="hero" id="top">
      <div className="hero-left">
        <div className="tag">
          <i />
          РУЧНАЯ 3D-ПЕЧАТЬ · МАСШТАБ 70 СМ
        </div>
        <h1>
          Арт-фигурки <span className="hl">70&nbsp;см</span>
          <br />
          в&nbsp;твой
          <br />
          интерьер
        </h1>
        <p className="sub">
          Коллекционные шарнирные скульптуры малыми тиражами. Печать на Bambu Lab, ручная сборка и
          идеальная геометрия деталей.
        </p>
        <div className="cta">
          <button className="btn primary" type="button" onClick={onCatalog}>
            СМОТРЕТЬ КОЛЛЕКЦИЮ →
          </button>
          <button className="btn secondary" type="button" onClick={onKnightAngles}>
            РЫЦАРЬ #18 · 4 РАКУРСА
          </button>
        </div>
        <div className="specs">
          <div className="specs-in">
            <div className="spec">
              <b>70 СМ</b>
              <span>Высота</span>
            </div>
            <div className="spec">
              <b>20</b>
              <span>Концептов</span>
            </div>
            <div className="spec">
              <b>5–7 ДНЕЙ</b>
              <span>Под заказ</span>
            </div>
            <div className="spec">
              <b>360°</b>
              <span>Шарниры</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-right">
        <button className="frame" type="button" onClick={() => onOpen('18')} aria-label="Открыть Рыцарь-хром">
          <img src={knight.image} alt="Рыцарь-хром #18" />
          <span className="badge-flag">#18 · ФЛАГМАН</span>
          <span className="badge-vert">MONOLIT 70 · DROP 01</span>
          <span className="info">
            <span>
              <span className="t">Рыцарь-хром</span>
              <span className="m">Хром + слоновая кость</span>
            </span>
            <span className="p">{formatPrice(knight.price70)}</span>
          </span>
        </button>
        <div className="thumbs">
          {PREVIEWS.map((id) => {
            const item = getFigurine(id)!
            return (
              <button className="th" type="button" key={id} onClick={() => onOpen(id)} aria-label={item.name}>
                <img src={item.image} alt={item.name} />
                <span>#{id}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
