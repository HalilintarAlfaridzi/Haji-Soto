import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import ContactCard from '../components/location/ContactCard'
import LocationMap from '../components/location/LocationMap'
import { ctaLinks } from '../data/ctaLinks'

function Contact() {
  return (
    <section className="page-section">
      <Container>
        <SectionHeader
          eyebrow="Contact / Location"
          title="Datang Langsung ke Haji Soto"
          description="Temukan Haji Soto di Magelang dan nikmati soto hangat bersama keluarga."
          align="center"
        />
        <div className="contact-layout">
          <div>
            <ContactCard />
            <div className="contact-order">
              <h2>Pesan online, bantuan, atau arahkan ke resto</h2>
              <div className="button-row">
                <Button href={ctaLinks.gofood} variant="accent" icon={ShoppingBag}>
                  Pesan di GoFood
                </Button>
                <Button href={ctaLinks.grabfood} variant="outline" icon={ShoppingBag}>
                  Pesan di GrabFood
                </Button>
                <Button href={ctaLinks.customerService} icon={MessageCircle}>
                  Customer Service
                </Button>
                <Button href={ctaLinks.maps} variant="secondary" icon={MapPin}>
                  Buka Google Maps
                </Button>
              </div>
            </div>
          </div>
          <LocationMap />
        </div>
      </Container>
    </section>
  )
}

export default Contact
