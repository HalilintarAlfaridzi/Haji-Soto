import { Outlet } from 'react-router-dom'
import Footer from '../components/common/Footer'
import Navbar from '../components/navigation/Navbar'
import StickyMobileCTA from '../components/navigation/StickyMobileCTA'

function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  )
}

export default MainLayout
