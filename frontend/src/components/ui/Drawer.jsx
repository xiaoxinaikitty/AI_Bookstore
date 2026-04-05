import { X } from 'lucide-react'

function Drawer({ open, title, description, footer, onClose, children }) {
  if (!open) {
    return null
  }

  return (
    <div className="overlay" role="presentation">
      <div className="overlay__backdrop" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={title}>
        <header className="drawer__header">
          <div>
            <h3>{title}</h3>
            {description ? <p>{description}</p> : null}
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="关闭">
            <X size={18} />
          </button>
        </header>

        <div className="drawer__body">{children}</div>
        {footer ? <footer className="drawer__footer">{footer}</footer> : null}
      </aside>
    </div>
  )
}

export default Drawer
