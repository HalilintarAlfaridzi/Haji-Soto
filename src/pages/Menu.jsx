import { MessageCircle, ShoppingBag } from 'lucide-react'
import { useMemo, useState } from 'react'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import CategoryFilter from '../components/menu/CategoryFilter'
import MenuGrid from '../components/menu/MenuGrid'
import { ctaLinks } from '../data/ctaLinks'
import { menuCategories, menuItems } from '../data/menuItems'

function Menu() {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const filteredItems = useMemo(() => {
    if (activeCategory === 'Semua') return menuItems
    return menuItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <section className="page-section">
      <Container>
        <SectionHeader
          eyebrow="Menu Haji Soto"
          title="Pilih Soto Favoritmu"
          description="Lihat menu, harga, dan pilih cara pesan yang paling mudah untuk kamu."
          align="center"
        />
        <CategoryFilter
          categories={menuCategories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />
        <MenuGrid items={filteredItems} />
        <div className="platform-cta">
          <div>
            <p className="eyebrow">Pesan online</p>
            <h2>Mau tanya menu atau langsung order?</h2>
            <p>Pesanan online diarahkan ke GoFood atau GrabFood. WhatsApp tersedia untuk Customer Service.</p>
          </div>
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
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Menu
