import { MapPin } from 'lucide-react'
import Button from '../common/Button'
import { contactInfo } from '../../data/contactInfo'
import { ctaLinks } from '../../data/ctaLinks'

function LocationMap({ compact = false }) {
  return (
    <div className={`map-panel ${compact ? 'map-panel-compact' : ''}`}>
      <iframe
        title="Google Maps Haji Soto Magelang"
        src={contactInfo.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="map-panel-actions">
        <Button href={ctaLinks.maps} icon={MapPin}>
          Buka di Google Maps
        </Button>
      </div>
    </div>
  )
}

export default LocationMap
