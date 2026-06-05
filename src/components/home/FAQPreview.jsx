import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeader from '../common/SectionHeader'
import FAQAccordion from '../faq/FAQAccordion'
import { faqItems } from '../../data/faqItems'

function FAQPreview() {
  return (
    <section className="section">
      <Container className="faq-preview">
        <SectionHeader
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Ditanyakan"
          description="Jawaban singkat sebelum kamu pesan atau datang ke Haji Soto."
          align="center"
        />
        <FAQAccordion items={faqItems.slice(0, 4)} />
        <div className="center-actions">
          <Button to="/faq" variant="outline" icon={ArrowRight}>
            Lihat Semua FAQ
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default FAQPreview
