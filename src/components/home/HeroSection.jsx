import { Clock, MapPin, MessageCircle, ShoppingBag, Utensils } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../common/Button'
import Container from '../common/Container'
import { contactInfo } from '../../data/contactInfo'
import { ctaLinks } from '../../data/ctaLinks'
import { assetPath } from '../../utils/assetPath'

function HeroSection() {
  return (
    <section className="hero-section">
      <Container className="hero-grid">
        <div className="hero-copy reveal">
          <Badge>Restoran soto keluarga di Magelang</Badge>
          <h1>Soto Hangat untuk Momen Makan Keluarga</h1>
          <p>
            Nikmati Soto Ayam dan Soto Sapi khas Haji Soto dengan suasana resto
            yang bersih, nyaman, dan modern di Magelang.
          </p>
          <div className="hero-actions">
            <Button href={ctaLinks.gofood} icon={ShoppingBag}>
              Pesan di GoFood
            </Button>
            <Button href={ctaLinks.grabfood} variant="accent" icon={ShoppingBag}>
              Pesan di GrabFood
            </Button>
            <Button to="/menu" variant="secondary" icon={Utensils}>
              Lihat Menu
            </Button>
            <Button href={ctaLinks.customerService} variant="ghost" icon={MessageCircle}>
              Customer Service
            </Button>
          </div>
          <div className="hero-info" aria-label="Informasi resto">
            <span>
              <MapPin size={18} aria-hidden="true" />
              {contactInfo.location}
            </span>
            <span>
              <Clock size={18} aria-hidden="true" />
              {contactInfo.openingHours}
            </span>
          </div>
        </div>
        <div className="hero-media reveal reveal-delay">
          <img
            src={assetPath('/images/hero/soto-hero.webp')}
            alt="Semangkuk soto hangat Haji Soto dengan kuah gurih"
            loading="eager"
          />
          <div className="float-card float-card-top">Soto Ayam & Soto Sapi</div>
          <div className="float-card float-card-bottom">Cocok untuk keluarga</div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
