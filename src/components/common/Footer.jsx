import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactInfo } from '../../data/contactInfo'
import { ctaLinks } from '../../data/ctaLinks'
import { navigationLinks } from '../../data/navigationLinks'
import Container from './Container'
import Logo from './Logo'

function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Haji Soto - Restoran soto keluarga di Magelang dengan suasana hangat,
            bersih, dan modern.
          </p>
        </div>
        <div>
          <h2>Navigasi</h2>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigationLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2>Kontak</h2>
          <ul className="footer-contact">
            <li>
              <MapPin size={17} aria-hidden="true" />
              <span>{contactInfo.address}</span>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <span>{contactInfo.openingHours}</span>
            </li>
            <li>
              <MessageCircle size={17} aria-hidden="true" />
              <a href={ctaLinks.customerService} target="_blank" rel="noreferrer">
                {contactInfo.displayPhone}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container>
        <div className="footer-bottom">
          <span>Copyright 2026 Haji Soto. All rights reserved.</span>
          <span>Soto Ayam & Soto Sapi Magelang</span>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
