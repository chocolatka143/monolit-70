type HeaderProps = {
  favoriteCount: number
  cartCount: number
  favoritesOnly: boolean
  onFavorites: () => void
  onCart: () => void
}

export function Header({
  favoriteCount,
  cartCount,
  favoritesOnly,
  onFavorites,
  onCart,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="MONOLIT 70, наверх">
        <span className="wordmark">
          <span>MONOLIT</span>
          <span className="wm-70">70</span>
        </span>
        <span className="drop">DROP 01</span>
      </a>
      <nav className="site-nav" aria-label="Разделы">
        <a href="#catalog">Каталог</a>
        <a href="#atelier">Мастерская</a>
        <a href="#delivery">Доставка и FAQ</a>
      </nav>
      <div className="actions">
        <button
          className={`pill fav${favoritesOnly ? ' is-on' : ''}`}
          type="button"
          onClick={onFavorites}
          aria-pressed={favoritesOnly}
          aria-label={`Избранное, ${favoriteCount}`}
        >
          <span className="h" aria-hidden="true">
            {favoriteCount > 0 ? '♥' : '♡'}
          </span>
          <span className="n">{favoriteCount}</span>
        </button>
        <button className="pill cart" type="button" onClick={onCart} aria-label={`Корзина, ${cartCount}`}>
          <span className="lbl">Корзина</span>
          <span className="cnt">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}
