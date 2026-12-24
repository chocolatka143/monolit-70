import { useEffect, useMemo, useState } from 'react'
import { Atelier } from './components/Atelier'
import { CartDrawer, type CartLine } from './components/CartDrawer'
import { Catalog, type SortId } from './components/Catalog'
import { DeliveryFaq } from './components/DeliveryFaq'
import { Footer, LegalModal } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductModal } from './components/ProductModal'
import {
  getFigurine,
  type CategoryId,
  type KnightViewId,
  type SizeId,
} from './data/figurines'
import { readJson, writeJson } from './lib/storage'

const FAVORITES_KEY = 'monolit70-favorites'
const CART_KEY = 'monolit70-cart'

function lineKey(id: string, size: SizeId) {
  return `${id}:${size}`
}

export default function App() {
  const [favorites, setFavorites] = useState<string[]>(() => readJson(FAVORITES_KEY, []))
  const [cart, setCart] = useState<CartLine[]>(() => readJson(CART_KEY, []))
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [sort, setSort] = useState<SortId>('default')
  const [openId, setOpenId] = useState<string | null>(null)
  const [size, setSize] = useState<SizeId>('70')
  const [view, setView] = useState<KnightViewId>('studio')
  const [cartOpen, setCartOpen] = useState(false)
  const [legal, setLegal] = useState<'offer' | 'privacy' | null>(null)
  const [toast, setToast] = useState('')

  const openFigurine = openId ? getFigurine(openId) : undefined
  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart])

  useEffect(() => {
    writeJson(FAVORITES_KEY, favorites)
  }, [favorites])

  useEffect(() => {
    writeJson(CART_KEY, cart)
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 1800)
    return () => window.clearTimeout(timer)
  }, [toast])

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function toggleFavorite(id: string) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function addToCart(id: string, nextSize: SizeId = '70') {
    setCart((current) => {
      const existing = current.find((line) => lineKey(line.id, line.size) === lineKey(id, nextSize))
      if (existing) {
        return current.map((line) =>
          lineKey(line.id, line.size) === lineKey(id, nextSize) ? { ...line, qty: line.qty + 1 } : line,
        )
      }
      return [...current, { id, size: nextSize, qty: 1 }]
    })
    const figurine = getFigurine(id)
    setToast(figurine ? `${figurine.name} · ${nextSize} см в корзине` : 'Добавлено в корзину')
  }

  function openProduct(id: string, nextView: KnightViewId = 'studio') {
    setOpenId(id)
    setSize('70')
    setView(nextView)
  }

  function showFavorites() {
    setFavoritesOnly(true)
    setCategory('all')
    scrollTo('catalog')
  }

  return (
    <>
      <Header
        favoriteCount={favorites.length}
        cartCount={cartCount}
        favoritesOnly={favoritesOnly}
        onFavorites={showFavorites}
        onCart={() => setCartOpen(true)}
      />
      <Hero
        onCatalog={() => scrollTo('catalog')}
        onKnightAngles={() => openProduct('18', 'front')}
        onOpen={(id) => openProduct(id)}
      />
      <Catalog
        category={category}
        favoritesOnly={favoritesOnly}
        favorites={favorites}
        sort={sort}
        onCategory={setCategory}
        onFavoritesOnly={() => setFavoritesOnly((value) => !value)}
        onSort={setSort}
        onOpen={(id) => openProduct(id)}
        onFavorite={toggleFavorite}
        onAdd={(id) => addToCart(id, '70')}
      />
      <Atelier />
      <DeliveryFaq />
      <Footer onLegal={setLegal} />

      {openFigurine ? (
        <ProductModal
          figurine={openFigurine}
          size={size}
          view={view}
          favorite={favorites.includes(openFigurine.id)}
          onSize={setSize}
          onView={setView}
          onFavorite={() => toggleFavorite(openFigurine.id)}
          onAdd={() => addToCart(openFigurine.id, size)}
          onClose={() => setOpenId(null)}
        />
      ) : null}

      {cartOpen ? (
        <CartDrawer
          lines={cart}
          onClose={() => setCartOpen(false)}
          onQty={(id, lineSize, qty) => {
            setCart((current) =>
              qty <= 0
                ? current.filter((line) => lineKey(line.id, line.size) !== lineKey(id, lineSize))
                : current.map((line) =>
                    lineKey(line.id, line.size) === lineKey(id, lineSize) ? { ...line, qty } : line,
                  ),
            )
          }}
          onRemove={(id, lineSize) => {
            setCart((current) =>
              current.filter((line) => lineKey(line.id, line.size) !== lineKey(id, lineSize)),
            )
          }}
          onCheckout={() => setCart([])}
        />
      ) : null}

      {legal ? <LegalModal kind={legal} onClose={() => setLegal(null)} /> : null}
      {toast ? <div className="toast">{toast}</div> : null}
    </>
  )
}
