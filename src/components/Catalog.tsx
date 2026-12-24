import {
  CATEGORIES,
  CATEGORY_LABEL,
  FIGURINES,
  formatPrice,
  type CategoryId,
  type Figurine,
} from '../data/figurines'

export type SortId = 'default' | 'asc' | 'desc'

type CatalogProps = {
  category: CategoryId | 'all'
  favoritesOnly: boolean
  favorites: string[]
  sort: SortId
  onCategory: (id: CategoryId | 'all') => void
  onFavoritesOnly: () => void
  onSort: (id: SortId) => void
  onOpen: (id: string) => void
  onFavorite: (id: string) => void
  onAdd: (id: string) => void
}

function sortItems(items: Figurine[], sort: SortId) {
  if (sort === 'asc') return [...items].sort((a, b) => a.price70 - b.price70 || a.id.localeCompare(b.id))
  if (sort === 'desc') return [...items].sort((a, b) => b.price70 - a.price70 || a.id.localeCompare(b.id))
  return items
}

export function Catalog({
  category,
  favoritesOnly,
  favorites,
  sort,
  onCategory,
  onFavoritesOnly,
  onSort,
  onOpen,
  onFavorite,
  onAdd,
}: CatalogProps) {
  const visible = sortItems(
    FIGURINES.filter((item) => {
      if (favoritesOnly && !favorites.includes(item.id)) return false
      if (category !== 'all' && item.category !== category) return false
      return true
    }),
    sort,
  )

  return (
    <section className="section" id="catalog">
      <div className="cat-head">
        <div>
          <div className="eyebrow">DROP 01 · 20 КОНЦЕПТОВ</div>
          <h2>Каталог</h2>
        </div>
        <div className="toolbar">
          <div className="filters" role="tablist" aria-label="Категории">
            {CATEGORIES.map((item) => {
              const count =
                item.id === 'all'
                  ? FIGURINES.length
                  : FIGURINES.filter((figurine) => figurine.category === item.id).length
              const active = category === item.id
              return (
                <button
                  key={item.id}
                  className={`f${active ? ' active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategory(item.id)}
                >
                  {item.label}
                  {item.id === 'all' ? <span className="c">· {count}</span> : null}
                </button>
              )
            })}
          </div>
          <div className="sort-row">
            <button
              className={`f${favoritesOnly ? ' active' : ''}`}
              type="button"
              aria-pressed={favoritesOnly}
              onClick={onFavoritesOnly}
            >
              Избранное
              <span className="c">· {favorites.length}</span>
            </button>
            <label className={`sort${sort !== 'default' ? ' active' : ''}`}>
              <span className="sr-only">Сортировка</span>
              <select
                value={sort}
                onChange={(event) => onSort(event.target.value as SortId)}
                aria-label="Сортировка по цене"
              >
                <option value="default">По умолчанию</option>
                <option value="asc">Сначала дешевле</option>
                <option value="desc">Сначала дороже</option>
              </select>
            </label>
          </div>
        </div>
      </div>
      <div className="grid">
        {visible.length === 0 ? (
          <div className="empty">В избранном пока пусто. Отметьте фигурки сердцем на карточке.</div>
        ) : (
          visible.map((item) => {
            const saved = favorites.includes(item.id)
            return (
              <article className="card" key={item.id}>
                <button className="ph" type="button" onClick={() => onOpen(item.id)} aria-label={`Открыть ${item.name}`}>
                  <img src={item.image} alt={item.name} />
                  <span className="num">#{item.id}</span>
                </button>
                <button
                  className={`heart${saved ? ' is-on' : ''}`}
                  type="button"
                  aria-pressed={saved}
                  aria-label={saved ? `Убрать ${item.name} из избранного` : `Добавить ${item.name} в избранное`}
                  onClick={() => onFavorite(item.id)}
                >
                  {saved ? '♥' : '♡'}
                </button>
                <div className="bd">
                  <button
                    type="button"
                    onClick={() => onOpen(item.id)}
                    style={{ background: 'none', border: 0, padding: 0, textAlign: 'left', color: 'inherit' }}
                  >
                    <div className="nm">{item.name}</div>
                    <div className="meta">{CATEGORY_LABEL[item.category]}</div>
                    <div className="pr">{formatPrice(item.price70)}</div>
                  </button>
                  <button className="add" type="button" onClick={() => onAdd(item.id)}>
                    + В корзину
                  </button>
                </div>
              </article>
            )
          })
        )}
      </div>
    </section>
  )
}
