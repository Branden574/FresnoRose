'use client'

import FrameCanvas from '@/components/home/FrameCanvas'
import HeroOverlay from '@/components/home/HeroOverlay'
import EventsSection from '@/components/home/EventsSection'
import VipSection from '@/components/home/VipSection'
import PrivateEventsSection from '@/components/home/PrivateEventsSection'
import WeddingsSection from '@/components/home/WeddingsSection'
import GallerySection from '@/components/home/GallerySection'
import WhyChooseSection from '@/components/home/WhyChooseSection'
import FaqSection from '@/components/home/FaqSection'
import FinalCta from '@/components/home/FinalCta'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <FrameCanvas />
      <HeroOverlay />
      <main id="pageRoot">
        <EventsSection />
        <VipSection />
        <PrivateEventsSection />
        <WeddingsSection />
        <GallerySection />
        <WhyChooseSection />
        <FaqSection />
        <FinalCta />
        <Footer />
      </main>
    </>
  )
}
