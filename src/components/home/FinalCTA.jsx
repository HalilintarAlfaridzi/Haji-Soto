import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import { ctaLinks } from '../../data/ctaLinks'

function FinalCTA() {
  return (
    <section className="section final-cta-section">
      <Container>
        <div className="final-cta">
          <div>
            <p className="eyebrow">Order atau datang langsung</p>
            <h2>Sudah Siap Menikmati Soto Hangat Hari Ini?</h2>
            <p>
              Pesan online lewat GoFood atau GrabFood, hubungi Customer Service
              untuk bantuan, atau datang langsung ke resto.
            </p>
          </div>
          <div className="final-cta-actions">
            <Button href={ctaLinks.gofood} variant="accent" icon={ShoppingBag}>
              Pesan di GoFood
            </Button>
            <Button href={ctaLinks.grabfood} variant="outline" icon={ShoppingBag}>
              Pesan di GrabFood
            </Button>
            <Button href={ctaLinks.customerService} variant="outline" icon={MessageCircle}>
              Customer Service
            </Button>
            <Button href={ctaLinks.maps} variant="secondary" icon={MapPin}>
              Buka Maps
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FinalCTA
