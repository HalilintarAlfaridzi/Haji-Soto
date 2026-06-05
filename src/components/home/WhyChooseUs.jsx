import { Home, MapPin, ShieldCheck, Smartphone, Soup } from 'lucide-react'
import Container from '../common/Container'
import SectionHeader from '../common/SectionHeader'

const benefits = [
  {
    icon: Soup,
    title: 'Rasa Hangat yang Familiar',
    description: 'Soto yang cocok untuk lidah keluarga.',
  },
  {
    icon: Home,
    title: 'Tempat Bersih & Nyaman',
    description: 'Cocok untuk makan langsung bersama keluarga.',
  },
  {
    icon: Smartphone,
    title: 'Pesan Online Mudah',
    description: 'Pesan lewat GoFood atau GrabFood, WhatsApp untuk bantuan.',
  },
  {
    icon: MapPin,
    title: 'Lokasi Mudah Dikunjungi',
    description: 'Resto fisik di Magelang dengan akses yang jelas.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section section-green">
      <Container>
        <SectionHeader
          eyebrow="Kenapa Haji Soto"
          title="Dibuat untuk Makan Nyaman Bersama Keluarga"
          description="Dari rasa, tempat, sampai cara pesan, semuanya dibuat agar pengalaman makan lebih mudah dan menyenangkan."
          align="center"
        />
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <div className="benefit-icon">
                <benefit.icon aria-hidden="true" />
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
        <div className="trust-strip">
          <ShieldCheck aria-hidden="true" />
          <span>Brand lokal dengan tampilan rapi, lokasi jelas, dan pengalaman pesan yang sederhana.</span>
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUs
