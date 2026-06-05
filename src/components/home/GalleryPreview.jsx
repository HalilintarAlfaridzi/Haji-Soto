import { Camera } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeader from '../common/SectionHeader'
import { galleryItems } from '../../data/galleryItems'

function GalleryPreview() {
  return (
    <section className="section">
      <Container>
        <div className="section-head-row">
          <SectionHeader
            eyebrow="Gallery"
            title="Lihat Suasana Haji Soto"
            description="Makanan hangat, tempat bersih, dan suasana yang nyaman untuk keluarga."
          />
          <Button to="/gallery" variant="outline" icon={Camera}>
            Buka Gallery
          </Button>
        </div>
        <div className="gallery-preview-grid">
          {galleryItems.slice(0, 4).map((item, index) => (
            <article className={`gallery-card ${index === 0 ? 'gallery-card-large' : ''}`} key={item.id}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default GalleryPreview
