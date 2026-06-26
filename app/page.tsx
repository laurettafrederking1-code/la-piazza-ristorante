import HeroSection from '@/app/components/HeroSection'
import PromoBanner from '@/app/components/PromoBanner'
import WhyLaPiazza from '@/app/components/WhyLaPiazza'
import MenusPreview from '@/app/components/MenusPreview'
import CoffeeSection from '@/app/components/CoffeeSection'
import AboutSection from '@/app/components/AboutSection'
import ReservationSection from '@/app/components/ReservationSection'
import TestimonialsSection from '@/app/components/TestimonialsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromoBanner />
      <WhyLaPiazza />
      <MenusPreview />
      <CoffeeSection />
      <AboutSection />
      <ReservationSection />
      <TestimonialsSection />
    </>
  )
}
