import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"
import { TallerSection } from "@/components/taller-section"
import { SupportSection } from "@/components/support-section"
import { LocationSection } from "@/components/location-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductCatalog />
      <TallerSection />
      <SupportSection />
      <LocationSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
