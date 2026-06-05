import { MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import GalleryGrid from '../components/gallery/GalleryGrid'
import Lightbox from '../components/gallery/Lightbox'
import { ctaLinks } from '../data/ctaLinks'
import { galleryItems } from '../data/galleryItems'

function Gallery() {
  const [activeItem, setActiveItem] = useState(null)

  return (
    <section className="page-section">
      <Container>
        <SectionHeader
          eyebrow="Gallery"
          title="Suasana Hangat di Setiap Sajian"
          description="Lihat pilihan menu, suasana resto, dan momen makan keluarga di Haji Soto."
          align="center"
        />
        <GalleryGrid items={galleryItems} onOpen={setActiveItem} />
        <div className="center-actions">
          <Button href={ctaLinks.maps} icon={MapPin}>
            Lihat Lokasi
          </Button>
          <Button href={ctaLinks.customerService} variant="secondary" icon={MessageCircle}>
            Customer Service
          </Button>
        </div>
      </Container>
      <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  )
}

export default Gallery
