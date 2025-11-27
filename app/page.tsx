import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import MarqueeSection from "@/components/marquee-section"
import ManifestoSection from "@/components/manifesto-section"
import ImpactSection from "@/components/impact-section"
import ProductShowcase from "@/components/product-showcase"
import BrandingSection from "@/components/branding-section"
import PhotoGrid from "@/components/photo-grid"
import CorrectPlaceSection from "@/components/correct-place-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <ManifestoSection />
      <ImpactSection />
      <ProductShowcase />
      <BrandingSection />
      <PhotoGrid />
      <CorrectPlaceSection />
      <Footer />
    </main>
  )
}
