export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  images: string[]
  availability: "En Stock" | "Pocas Unidades" | "Bajo Pedido" | "Agotado"
  category: string
  description: string
  specifications: Record<string, string>
  features: string[]
  stock: number
  sku: string
  isOnSale: boolean
  tags: string[]
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
  productCount: number
}

export interface Brand {
  id: string
  name: string
  logo?: string
  description: string
  productCount: number
}

// Categories data
export const categories: Category[] = [
  {
    id: "llantas",
    name: "Llantas",
    description: "Llantas para motocicletas urbanas y deportivas",
    icon: "tire",
    productCount: 15,
  },
  {
    id: "baterias",
    name: "Baterías",
    description: "Baterías de gel y ácido para motocicletas",
    icon: "battery",
    productCount: 12,
  },
  {
    id: "cilindros",
    name: "Cilindros",
    description: "Cilindros completos para motores",
    icon: "cylinder",
    productCount: 8,
  },
  {
    id: "pistones",
    name: "Pistones",
    description: "Pistones forjados y estándar",
    icon: "piston",
    productCount: 10,
  },
  {
    id: "bielas",
    name: "Bielas",
    description: "Bielas completas reforzadas",
    icon: "crankshaft",
    productCount: 6,
  },
  {
    id: "kitderodajes",
    name: "Kit de Rodajes",
    description: "Kit completo de rodamientos",
    icon: "bearing",
    productCount: 5,
  },
  {
    id: "bandasdefreno",
    name: "Bandas de Freno",
    description: "Bandas para frenos de tambor",
    icon: "brake-band",
    productCount: 8,
  },
  {
    id: "rines",
    name: "Rines",
    description: "Rines de aleación deportivos",
    icon: "rim",
    productCount: 4,
  },
  {
    id: "pastillasparafreno",
    name: "Pastillas para Freno",
    description: "Pastillas de freno de disco",
    icon: "brake-disc",
    productCount: 20,
  },
]

// Brands data
export const brands: Brand[] = [
  {
    id: "yamaha",
    name: "Yamaha",
    description: "Repuestos originales y compatibles para motocicletas Yamaha",
    productCount: 89,
  },
  {
    id: "honda",
    name: "Honda",
    description: "Piezas de calidad para toda la línea Honda",
    productCount: 76,
  },
  {
    id: "kawasaki",
    name: "Kawasaki",
    description: "Repuestos para motocicletas deportivas y urbanas Kawasaki",
    productCount: 54,
  },
  {
    id: "suzuki",
    name: "Suzuki",
    description: "Componentes originales y aftermarket para Suzuki",
    productCount: 43,
  },
  {
    id: "ktm",
    name: "KTM",
    description: "Repuestos para motocicletas de alto rendimiento KTM",
    productCount: 38,
  },
  {
    id: "bajaj",
    name: "Bajaj",
    description: "Piezas para la popular línea de motocicletas Bajaj",
    productCount: 67,
  },
  {
    id: "tvs",
    name: "TVS",
    description: "Repuestos para motocicletas TVS Apache y otros modelos",
    productCount: 29,
  },
  {
    id: "hero",
    name: "Hero",
    description: "Componentes para motocicletas Hero MotoCorp",
    productCount: 31,
  },
  {
    id: "michelin",
    name: "Michelin",
    description: "Llantas de alta calidad para motocicletas",
    productCount: 12,
  },
  {
    id: "brembo",
    name: "Brembo",
    description: "Pastillas de freno de alta calidad",
    productCount: 20,
  },
  {
    id: "yuasa",
    name: "Yuasa",
    description: "Baterías de gel AGM",
    productCount: 10,
  },
]

// Products database
export const products: Product[] = [
  {
    id: 1,
    name: "Llanta Delantera 90/90-18",
    brand: "Michelin",
    price: 0,
    images: ["/productos/llanta-delantera-michelin.jpg"],
    availability: "En Stock",
    category: "Llantas",
    description:
      "Llanta delantera de alta calidad para motocicletas urbanas y deportivas. Excelente agarre en seco y mojado.",
    specifications: {
      Marca: "Michelin",
      Medida: "90/90-18",
      Posición: "Delantera",
      Tipo: "Tubeless",
      Índice_de_carga: "51P",
      Patrón: "City Pro",
    },
    features: [
      "Excelente agarre en superficies húmedas",
      "Larga durabilidad",
      "Diseño optimizado para ciudad",
      "Construcción radial",
    ],
    stock: 12,
    sku: "LL-MICH-001",
    isOnSale: false,
    tags: ["llanta", "michelin", "delantera", "90/90-18"],
  },
  {
    id: 2,
    name: "Batería 12V 7Ah Gel",
    brand: "Yuasa",
    price: 0,
    images: ["/productos/bateria-yuasa-gel.jpg"],
    availability: "En Stock",
    category: "Baterías",
    description: "Batería de gel libre de mantenimiento, ideal para motocicletas de media cilindrada.",
    specifications: {
      Marca: "Yuasa",
      Voltaje: "12V",
      Capacidad: "7Ah",
      Tipo: "Gel AGM",
      Dimensiones: "150x65x95mm",
      Terminales: "Estándar",
    },
    features: ["Libre de mantenimiento", "Tecnología AGM", "Resistente a vibraciones", "Larga vida útil"],
    stock: 8,
    sku: "BAT-YUA-002",
    isOnSale: false,
    tags: ["bateria", "yuasa", "gel", "12v"],
  },
  {
    id: 3,
    name: "Cilindro Completo 150cc",
    brand: "Yamaha",
    price: 0,
    images: ["/productos/cilindro-yamaha-150.jpg"],
    availability: "Bajo Pedido",
    category: "Cilindros",
    description: "Cilindro completo original para motores Yamaha 150cc. Incluye pistón y anillos.",
    specifications: {
      Marca: "Yamaha",
      Cilindrada: "150cc",
      Diámetro: "57mm",
      Material: "Hierro fundido",
      Incluye: "Pistón y anillos",
      Código_OEM: "YAM-CIL-150",
    },
    features: ["Repuesto original Yamaha", "Incluye kit completo", "Acabado cromado interior", "Garantía de fábrica"],
    stock: 2,
    sku: "CIL-YAM-003",
    isOnSale: false,
    tags: ["cilindro", "yamaha", "150cc", "original"],
  },
  {
    id: 4,
    name: "Pistón Forjado 0.50",
    brand: "Honda",
    price: 0,
    images: ["/productos/piston-honda-forjado.jpg"],
    availability: "En Stock",
    category: "Pistones",
    description: "Pistón forjado de alta resistencia para motores Honda. Medida 0.50 sobrecalibrado.",
    specifications: {
      Marca: "Honda",
      Medida: "0.50 sobrecalibrado",
      Material: "Aleación forjada",
      Diámetro: "52.5mm",
      Incluye: "Anillos y pasador",
      Aplicación: "CB125, CBF125",
    },
    features: [
      "Material forjado de alta resistencia",
      "Incluye anillos premium",
      "Acabado mecanizado de precisión",
      "Mayor durabilidad",
    ],
    stock: 6,
    sku: "PIS-HON-004",
    isOnSale: false,
    tags: ["piston", "honda", "forjado", "0.50"],
  },
  {
    id: 5,
    name: "Biela Completa Reforzada",
    brand: "Kawasaki",
    price: 0,
    images: ["/productos/biela-kawasaki-reforzada.jpg"],
    availability: "Pocas Unidades",
    category: "Bielas",
    description: "Biela completa reforzada para motores Kawasaki de alta cilindrada. Construcción robusta.",
    specifications: {
      Marca: "Kawasaki",
      Aplicación: "Ninja 250, Z250",
      Material: "Acero forjado",
      Longitud: "105mm",
      Incluye: "Rodamientos y tornillería",
      Tratamiento: "Balanceado dinámicamente",
    },
    features: [
      "Construcción reforzada",
      "Balanceado de fábrica",
      "Rodamientos de alta calidad",
      "Tornillería incluida",
    ],
    stock: 3,
    sku: "BIE-KAW-005",
    isOnSale: false,
    tags: ["biela", "kawasaki", "reforzada", "ninja"],
  },
  {
    id: 6,
    name: "Kit de Rodajes Completo",
    brand: "Suzuki",
    price: 0,
    images: ["/productos/kit-rodajes-suzuki.jpg"],
    availability: "En Stock",
    category: "Kit de Rodajes",
    description: "Kit completo de rodajes para motor Suzuki. Incluye todos los rodamientos necesarios.",
    specifications: {
      Marca: "Suzuki",
      Aplicación: "GSX-R150, GSX-S150",
      Cantidad: "8 rodamientos",
      Tipo: "Rodamientos de bolas",
      Calidad: "ABEC-5",
      Incluye: "Retenes y sellos",
    },
    features: [
      "Kit completo de rodamientos",
      "Calidad ABEC-5",
      "Incluye retenes originales",
      "Lubricación de larga duración",
    ],
    stock: 10,
    sku: "KIT-SUZ-006",
    isOnSale: false,
    tags: ["kit", "rodajes", "suzuki", "completo"],
  },
  {
    id: 7,
    name: "Bandas de Freno Traseras",
    brand: "Yamaha",
    price: 0,
    images: ["/productos/bandas-freno-yamaha.jpg"],
    availability: "En Stock",
    category: "Bandas de Freno",
    description: "Bandas de freno traseras originales para tambor Yamaha. Excelente poder de frenado.",
    specifications: {
      Marca: "Yamaha",
      Aplicación: "XTZ125, Crypton",
      Posición: "Traseras",
      Material: "Asbesto libre",
      Dimensiones: "110x25mm",
      Grosor: "4mm",
    },
    features: ["Material libre de asbesto", "Excelente poder de frenado", "Larga durabilidad", "Instalación directa"],
    stock: 15,
    sku: "BAN-YAM-007",
    isOnSale: false,
    tags: ["bandas", "freno", "yamaha", "traseras"],
  },
  {
    id: 8,
    name: "Rin Aleación 17 Pulgadas",
    brand: "Honda",
    price: 0,
    images: ["/productos/rin-honda-aleacion.jpg"],
    availability: "Bajo Pedido",
    category: "Rines",
    description: "Rin de aleación ligera 17 pulgadas para Honda deportivas. Diseño de 5 rayos.",
    specifications: {
      Marca: "Honda",
      Medida: "17 x 3.5 pulgadas",
      Material: "Aleación de aluminio",
      Diseño: "5 rayos",
      Aplicación: "CBR150R, CBR250R",
      Peso: "2.8 kg",
    },
    features: [
      "Aleación ligera de aluminio",
      "Diseño deportivo 5 rayos",
      "Menor peso no suspendido",
      "Acabado anodizado",
    ],
    stock: 1,
    sku: "RIN-HON-008",
    isOnSale: false,
    tags: ["rin", "honda", "aleacion", "17"],
  },
  {
    id: 9,
    name: "Pastillas Freno Delanteras Brembo",
    brand: "Brembo",
    price: 0,
    images: ["/productos/pastillas-brembo-delanteras.jpg"],
    availability: "En Stock",
    category: "Pastillas para Freno",
    description: "Pastillas de freno Brembo de alto rendimiento para frenos de disco delanteros.",
    specifications: {
      Marca: "Brembo",
      Aplicación: "Universal deportivas",
      Posición: "Delanteras",
      Material: "Sinterizado",
      Dimensiones: "65x45x8mm",
      Código: "07BB19SA",
    },
    features: [
      "Material sinterizado premium",
      "Excelente disipación de calor",
      "Frenado progresivo",
      "Larga durabilidad",
    ],
    stock: 20,
    sku: "PAS-BRE-009",
    isOnSale: false,
    tags: ["pastillas", "brembo", "delanteras", "sinterizado"],
  },
]

// Utility functions
export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category.toLowerCase() === categoryId.toLowerCase())
}

export function getProductsByBrand(brandName: string): Product[] {
  return products.filter((product) => product.brand.toLowerCase() === brandName.toLowerCase())
}

export function searchProducts(query: string): Product[] {
  const searchTerm = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
  )
}

export function getRelatedProducts(productId: number, limit = 4): Product[] {
  const currentProduct = getProductById(productId)
  if (!currentProduct) return []

  const related = products
    .filter((product) => product.id !== productId)
    .filter((product) => product.category === currentProduct.category || product.brand === currentProduct.brand)
    .slice(0, limit)

  return related
}

export function getFeaturedProducts(limit = 6): Product[] {
  return products.filter((product) => product.availability === "En Stock").slice(0, limit)
}

export function getOnSaleProducts(limit = 8): Product[] {
  return products
    .filter((product) => product.isOnSale && product.originalPrice)
    .sort((a, b) => {
      const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) * 100 : 0
      const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) * 100 : 0
      return discountB - discountA
    })
    .slice(0, limit)
}
