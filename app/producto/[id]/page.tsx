import { Header } from "@/components/header"
import { ProductDetail } from "@/components/product-detail"
import { RelatedProducts } from "@/components/related-products"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Footer } from "@/components/footer"
import { getProductById } from "@/lib/products-data"

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(Number.parseInt(params.id))

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
          <p className="text-muted-foreground">El producto que buscas no existe o ha sido removido.</p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProductDetail product={product} />
      <RelatedProducts currentProductId={product.id} />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
