import { X } from 'lucide-react'

function Lightbox({ item, onClose }) {
  if (!item) return null

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title}>
      <button className="lightbox-backdrop" type="button" onClick={onClose}>
        <span className="sr-only">Tutup gallery</span>
      </button>
      <div className="lightbox-panel">
        <button className="icon-button lightbox-close" type="button" onClick={onClose} aria-label="Tutup">
          <X aria-hidden="true" />
        </button>
        <img src={item.image} alt={item.alt} />
        <div>
          <span>{item.category}</span>
          <h2>{item.title}</h2>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
