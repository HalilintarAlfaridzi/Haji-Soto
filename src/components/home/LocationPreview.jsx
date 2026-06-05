import { Clock, MapPin, MessageCircle, ParkingCircle } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeader from '../common/SectionHeader'
import { contactInfo } from '../../data/contactInfo'
import { ctaLinks } from '../../data/ctaLinks'
import LocationMap from '../location/LocationMap'

function LocationPreview() {
  return (
    <section className="section section-location">
      <Container className="location-preview-grid">
        <div>
          <SectionHeader
            eyebrow="Lokasi"
            title="Mampir Langsung ke Resto"
            description="Haji Soto siap menyambut kamu dan keluarga di Magelang."
          />
          <div className="info-list">
            <div>
              <MapPin aria-hidden="true" />
              <span>{contactInfo.address}</span>
            </div>
            <div>
              <Clock aria-hidden="true" />
              <span>{contactInfo.openingHours}</span>
            </div>
            <div>
              <ParkingCircle aria-hidden="true" />
              <span>{contactInfo.parkingInfo}</span>
            </div>
          </div>
          <div className="button-row">
            <Button href={ctaLinks.maps} icon={MapPin}>
              Buka Google Maps
            </Button>
            <Button href={ctaLinks.customerService} variant="secondary" icon={MessageCircle}>
              Customer Service
            </Button>
          </div>
        </div>
        <LocationMap compact />
      </Container>
    </section>
  )
}

export default LocationPreview
