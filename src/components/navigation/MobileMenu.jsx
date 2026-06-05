import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Button from '../common/Button'
import { ctaLinks } from '../../data/ctaLinks'
import { navigationLinks } from '../../data/navigationLinks'

function MobileMenu({ isOpen, onClose }) {
  return (
    <div className={`mobile-menu ${isOpen ? 'mobile-menu-open' : ''}`} aria-hidden={!isOpen}>
      <nav aria-label="Mobile navigation">
        {navigationLinks.map((link) => (
          <NavLink key={link.path} to={link.path} onClick={onClose}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mobile-menu-actions">
        <Button href={ctaLinks.gofood} icon={ShoppingBag}>
          Pesan di GoFood
        </Button>
        <Button href={ctaLinks.grabfood} icon={ShoppingBag} variant="accent">
          Pesan di GrabFood
        </Button>
        <Button href={ctaLinks.customerService} icon={MessageCircle} variant="outline">
          Customer Service
        </Button>
        <Button href={ctaLinks.maps} icon={MapPin} variant="secondary">
          Buka Google Maps
        </Button>
      </div>
    </div>
  )
}

export default MobileMenu
