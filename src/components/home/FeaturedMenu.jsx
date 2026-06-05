import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeader from '../common/SectionHeader'
import MenuCard from '../menu/MenuCard'
import { menuItems } from '../../data/menuItems'

function FeaturedMenu() {
  const items = menuItems.filter((item) => item.isRecommended).slice(0, 3)

  return (
    <section className="section">
      <Container>
        <div className="section-head-row">
          <SectionHeader
            eyebrow="Menu Favorit"
            title="Menu Favorit Haji Soto"
            description="Pilihan soto hangat dengan rasa yang cocok untuk makan sendiri, bersama pasangan, atau keluarga."
          />
          <Button to="/menu" variant="outline" icon={ArrowRight}>
            Lihat Semua Menu
          </Button>
        </div>
        <div className="menu-grid featured-menu-grid">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedMenu
