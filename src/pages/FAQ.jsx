import { MapPin, MessageCircle } from 'lucide-react'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import FAQAccordion from '../components/faq/FAQAccordion'
import { ctaLinks } from '../data/ctaLinks'
import { faqItems } from '../data/faqItems'

function FAQ() {
  return (
    <section className="page-section faq-page">
      <Container className="faq-page-grid">
        <div className="faq-page-copy">
          <SectionHeader
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Ditanyakan"
            description="Jawaban cepat sebelum kamu memesan, reservasi, atau datang bersama keluarga."
          />
          <div className="button-row">
            <Button href={ctaLinks.customerService} icon={MessageCircle}>
              Customer Service
            </Button>
            <Button href={ctaLinks.maps} variant="secondary" icon={MapPin}>
              Buka Maps
            </Button>
          </div>
        </div>
        <FAQAccordion items={faqItems} />
      </Container>
    </section>
  )
}

export default FAQ
