type FooterProps = {
  onLegal: (kind: 'offer' | 'privacy') => void
}

export function Footer({ onLegal }: FooterProps) {
  return (
    <footer className="site-footer">
      <div>
        <div className="wordmark">
          <span>MONOLIT</span>
          <span className="wm-70">70</span>
        </div>
        <p>Коллекционные шарнирные арт-фигурки 70 см. DROP 01, малые тиражи, ручная сборка.</p>
      </div>
      <div>
        <h3>РАЗДЕЛЫ</h3>
        <div className="footer-links">
          <a href="#series">Серия 2</a>
          <a href="#top">Изделие №1</a>
          <a href="#atelier">Мастерская</a>
          <a href="#delivery">Доставка и FAQ</a>
        </div>
      </div>
      <div>
        <h3>КОНТАКТ И ДОКУМЕНТЫ</h3>
        <div className="footer-links">
          <span>Telegram: контакт появится к запуску продаж</span>
          <button className="linkish" type="button" onClick={() => onLegal('offer')}>
            Оферта
          </button>
          <button className="linkish" type="button" onClick={() => onLegal('privacy')}>
            Политика конфиденциальности
          </button>
        </div>
      </div>
    </footer>
  )
}

export function LegalModal({
  kind,
  onClose,
}: {
  kind: 'offer' | 'privacy'
  onClose: () => void
}) {
  const title = kind === 'offer' ? 'Оферта' : 'Политика конфиденциальности'
  const text =
    kind === 'offer'
      ? 'Текст публичной оферты для самозанятого продавца будет опубликован до первых оплаченных заказов. Сейчас витрина работает как демонстрация коллекции.'
      : 'Политика конфиденциальности будет опубликована до сбора заявок в рабочем режиме. Демо-корзина хранит состав заказа только в браузере, в localStorage.'

  return (
    <div className="overlay center" onClick={onClose} role="presentation">
      <div className="legal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal-top">
          <h2 id="legal-title">{title}</h2>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </div>
        <p className="lead">{text}</p>
      </div>
    </div>
  )
}
