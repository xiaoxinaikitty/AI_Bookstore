import { X } from 'lucide-react'

function Dialog({ open, title, description, footer, onClose, children }) {
  if (!open) {
    return null
  }

  return (
    <div className="overlay" role="presentation">
      <div className="overlay__backdrop" onClick={onClose} />
      <section className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <header className="dialog__header">
          <div>
            <h3>{title}</h3>
            {description ? <p>{description}</p> : null}
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="关闭">
            <X size={18} />
          </button>
        </header>

        <div className="dialog__body">{children}</div>
        {footer ? <footer className="dialog__footer">{footer}</footer> : null}
      </section>
    </div>
  )
}

export default Dialog
