import { Home, Utensils } from 'lucide-react'
import Button from '../components/common/Button'
import Container from '../components/common/Container'

function NotFound() {
  return (
    <section className="page-section not-found">
      <Container>
        <p className="eyebrow">404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p>Halaman yang kamu cari tidak tersedia. Kamu bisa kembali ke Home atau lihat menu Haji Soto.</p>
        <div className="center-actions">
          <Button to="/" icon={Home}>
            Kembali Home
          </Button>
          <Button to="/menu" variant="secondary" icon={Utensils}>
            Lihat Menu
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default NotFound
