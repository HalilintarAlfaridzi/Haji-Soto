import FAQPreview from '../components/home/FAQPreview'
import FeaturedMenu from '../components/home/FeaturedMenu'
import FinalCTA from '../components/home/FinalCTA'
import GalleryPreview from '../components/home/GalleryPreview'
import HeroSection from '../components/home/HeroSection'
import LocationPreview from '../components/home/LocationPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedMenu />
      <WhyChooseUs />
      <GalleryPreview />
      <LocationPreview />
      <FAQPreview />
      <FinalCTA />
    </>
  )
}

export default Home
