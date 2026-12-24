import { useEffect, useState, type FormEvent } from 'react'
import { formatPrice, getFigurine, heightLabel, priceFor, type SizeId } from '../data/figurines'

export type CartLine = {
  id: string
  size: SizeId
  qty: number
}

type CartDrawerProps = {
  lines: CartLine[]
  onClose: () => void
  onQty: (id: string, size: SizeId, qty: number) => void
  onRemove: (id: string, size: SizeId) => void
  onCheckout: () => void
}

type CheckoutForm = {
  name: string
  contact: string
  city: string
  comment: string
}

const EMPTY_FORM: CheckoutForm = { name: '', contact: '', city: '', comment: '' }

export function CartDrawer({ lines, onClose, onQty, onRemove, onCheckout }: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'form' | 'done'>('cart')
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM)
  const [order, setOrder] = useState('')
  const [error, setError] = useState('')

  const total = lines.reduce((sum, line) => {
    const figurine = getFigurine(line.id)
    if (!figurine) return sum
    return sum + priceFor(figurine, line.size) * line.qty
  }, 0)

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

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!form.name.trim() || !form.contact.trim() || !form.city.trim()) {
      setError('Заполните имя, контакт и город.')
      return
    }
    const stamp = Date.now().toString().slice(-6)
    setOrder(`M70-${stamp}`)
    setStep('done')
    onCheckout()
  }

  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-head">
          <h2 id="cart-title">{step === 'done' ? 'Заявка принята' : 'Корзина'}</h2>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Закрыть корзину">
            ×
          </button>
        </div>
        <div className="drawer-body">
          {step === 'done' ? (
            <div className="confirm">
              <div className="eyebrow">НОМЕР ЗАЯВКИ</div>
              <div className="order">{order}</div>
              <p className="note">
                Это демо-корзина витрины. Живые уведомления в Telegram подключим на этапе 4. Сейчас заявка
                остаётся только на этом экране.
              </p>
            </div>
          ) : null}

          {step === 'form' ? (
            <form className="checkout" id="checkout-form" onSubmit={submit}>
              <label>
                Имя
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                Telegram или телефон
                <input
                  value={form.contact}
                  onChange={(event) => setForm({ ...form, contact: event.target.value })}
                  autoComplete="tel"
                  required
                />
              </label>
              <label>
                Город
                <input
                  value={form.city}
                  onChange={(event) => setForm({ ...form, city: event.target.value })}
                  autoComplete="address-level2"
                  required
                />
              </label>
              <label>
                Комментарий
                <textarea
                  value={form.comment}
                  onChange={(event) => setForm({ ...form, comment: event.target.value })}
                />
              </label>
              {error ? <p className="note">{error}</p> : null}
            </form>
          ) : null}

          {step === 'cart' ? (
            lines.length === 0 ? (
              <p className="note">Корзина пуста. Добавьте фигурку из каталога.</p>
            ) : (
              lines.map((line) => {
                const figurine = getFigurine(line.id)
                if (!figurine) return null
                return (
                  <div className="cart-line" key={`${line.id}-${line.size}`}>
                    <img src={figurine.image} alt={figurine.name} />
                    <div>
                      <h3>{figurine.name}</h3>
                      <div className="size">
                        #{figurine.id} · {heightLabel(line.size)} · {formatPrice(priceFor(figurine, line.size))}
                      </div>
                      <div className="qty">
                        <button
                          type="button"
                          aria-label="Уменьшить количество"
                          onClick={() => onQty(line.id, line.size, line.qty - 1)}
                        >
                          −
                        </button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Увеличить количество"
                          onClick={() => onQty(line.id, line.size, line.qty + 1)}
                        >
                          +
                        </button>
                        <button className="remove" type="button" onClick={() => onRemove(line.id, line.size)}>
                          Убрать
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })
            )
          ) : null}
        </div>
        {step !== 'done' ? (
          <div className="drawer-foot">
            <div className="total-row">
              <span>Итого</span>
              <b>{formatPrice(total)}</b>
            </div>
            {step === 'cart' ? (
              <button
                className="btn primary"
                type="button"
                disabled={lines.length === 0}
                onClick={() => setStep('form')}
                style={{ width: '100%', opacity: lines.length === 0 ? 0.5 : 1 }}
              >
                Оформить заявку
              </button>
            ) : (
              <button className="btn primary" type="submit" form="checkout-form" style={{ width: '100%' }}>
                Отправить заявку
              </button>
            )}
            <p className="note">Демо-оформление. Оплата на витрине пока не списывается.</p>
          </div>
        ) : (
          <div className="drawer-foot">
            <button className="btn secondary" type="button" onClick={onClose} style={{ width: '100%' }}>
              Вернуться к коллекции
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
