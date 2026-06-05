import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Button from '../common/Button'
import Container from '../common/Container'
import Logo from '../common/Logo'
import { ctaLinks } from '../../data/ctaLinks'
import { navigationLinks } from '../../data/navigationLinks'
import MobileMenu from './MobileMenu'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [isOpen])

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <Container className="navbar-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigationLinks.map((link) => (
            <NavLink key={link.path} to={link.path}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="desktop-actions">
          <Button href={ctaLinks.gofood} icon={ShoppingBag} size="sm">
            Pesan Online
          </Button>
        </div>
        <button
          className="icon-button mobile-menu-toggle"
          type="button"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>
      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  )
}

export default Navbar
