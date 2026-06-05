import { MapPin, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { ctaLinks } from '../../data/ctaLinks'
import Button from '../common/Button'

function StickyMobileCTA() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className="sticky-mobile-cta">
        <Button onClick={() => setIsOpen(true)} icon={ShoppingBag}>
          Pesan Online
        </Button>
        <Button href={ctaLinks.maps} icon={MapPin} variant="secondary" aria-label="Buka Google Maps">
          Maps
        </Button>
      </div>
      <div className={`order-sheet ${isOpen ? 'order-sheet-open' : ''}`} aria-hidden={!isOpen}>
        <button className="order-sheet-backdrop" type="button" onClick={() => setIsOpen(false)}>
          <span className="sr-only">Tutup pilihan order</span>
        </button>
        <div className="order-sheet-panel" role="dialog" aria-modal="true" aria-label="Pilihan pesan online">
          <div className="order-sheet-head">
          <div>
              <h2>Pilih Cara Pesan</h2>
              <p>Pesanan online lewat GoFood atau GrabFood.</p>
            </div>
            <button className="icon-button" type="button" onClick={() => setIsOpen(false)} aria-label="Tutup">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="order-sheet-actions">
            <Button href={ctaLinks.gofood} icon={ShoppingBag} variant="accent">
              Pesan di GoFood
            </Button>
            <Button href={ctaLinks.grabfood} icon={ShoppingBag} variant="outline">
              Pesan di GrabFood
            </Button>
            <Button href={ctaLinks.customerService} icon={MessageCircle} variant="secondary">
              Customer Service
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default StickyMobileCTA
