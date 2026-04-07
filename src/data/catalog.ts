// ===========================================
// PRODUCT DATA
// ===========================================

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  material: string;
  price: number;
  originalPrice?: number;
  colors: ProductColor[];
  sizes: string[];
  category: string;
  subcategory: string;
  tags: string[];
  description: string;
  features: string[];
  images: string[];
  videoLoop?: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
  images: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "polo-yazbek-100",
    slug: "polo-yazbek-dry-fit",
    name: "Polo Dry-Fit Performance",
    brand: "Yazbek",
    material: "Poliéster 100%",
    price: 285,
    originalPrice: 320,
    colors: [
      { name: "Azul Marino", hex: "#1B2A5E", images: [] },
      { name: "Negro", hex: "#111111", images: [] },
      { name: "Blanco", hex: "#FAFAFA", images: [] },
      { name: "Rojo Corporativo", hex: "#CC1F1F", images: [] },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    category: "Polos",
    subcategory: "Dry-Fit",
    tags: ["corporativo", "deportivo", "dry-fit"],
    description:
      "Polo de alto rendimiento en poliéster 100% para uniformes corporativos. Tejido de microfibra con tecnología de absorción de humedad. Ideal para impresión digital y sublimación.",
    features: [
      "Tejido Dry-Fit anti-transpirante",
      "Corte ergonómico semi-ajustado",
      "Cuello tejido reforzado",
      "Costura doble en mangas",
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "polo-algodón-basic",
    slug: "polo-algodon-basic-cotton",
    name: "Polo Basic Cotton 190gr",
    brand: "Yazbek",
    material: "Algodón 100% Peinado",
    price: 195,
    colors: [
      { name: "Blanco", hex: "#FAFAFA", images: [] },
      { name: "Negro", hex: "#111111", images: [] },
      { name: "Gris Jaspeado", hex: "#9CA3AF", images: [] },
      { name: "Azul Cielo", hex: "#7BBEDD", images: [] },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    category: "Polos",
    subcategory: "Básico",
    tags: ["básico", "serigrafía", "algodón"],
    description:
      "El clásico polo de algodón peinado 190gr/m². La opción preferida para campañas de serigrafía de alto volumen. Textura suave y durabilidad lavado tras lavado.",
    features: [
      "Algodón 100% peinado 190gr/m²",
      "Cuello ribeteado doble aguja",
      "Costura lateral a la moda",
      "Compatible con serigrafía y bordado",
    ],
    images: [
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "chamarra-gabardina",
    slug: "chamarra-gabardina-ejecutiva",
    name: "Chamarra Ejecutiva Gabardina",
    brand: "ProWear",
    material: "Gabardina Poliéster-Algodón 65/35",
    price: 680,
    originalPrice: 780,
    colors: [
      { name: "Negro", hex: "#111111", images: [] },
      { name: "Azul Marino", hex: "#1B2A5E", images: [] },
      { name: "Gris Acero", hex: "#6B7280", images: [] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "Chamarras",
    subcategory: "Ejecutiva",
    tags: ["ejecutivo", "corporativo", "bordado"],
    description:
      "Chamarra de gabardina premium para uniformes ejecutivos. El material mixto garantiza durabilidad industrial con comfort diario. Perfecta para bordado en pecho y mangas.",
    features: [
      "Gabardina resistente al agua",
      "Forro interior térmico",
      "Bolsillos interiores con cierre",
      "Puños y cintura elásticos ajustables",
    ],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
  {
    id: "gorra-snapback",
    slug: "gorra-snapback-corporativa",
    name: "Gorra Snapback 6-Panel",
    brand: "Flexfit",
    material: "Algodón-Poliéster 60/40",
    price: 165,
    colors: [
      { name: "Negro", hex: "#111111", images: [] },
      { name: "Azul Marino", hex: "#1B2A5E", images: [] },
      { name: "Blanco", hex: "#FAFAFA", images: [] },
    ],
    sizes: ["Talla Única"],
    category: "Accesorios",
    subcategory: "Gorras",
    tags: ["gorra", "bordado", "promocional"],
    description:
      "Gorra de 6 paneles en algodón-poliéster con cierre trasero snapback ajustable. El formato ideal para bordado frontal de logotipos con hasta 15,000 puntadas.",
    features: [
      "6 paneles estructurados",
      "Frente pre-curvado",
      "Snapback plástico ajustable",
      "Ojales de ventilación metálicos",
    ],
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "hoodie-premium-new",
    slug: "hoodie-premium-v2",
    name: "Hoodie Premium French Terry",
    brand: "Yazbek",
    material: "100% Algodón Premium",
    price: 420,
    colors: [
      { name: "Negro Profundo", hex: "#000000", images: [] },
      { name: "Gris Jaspe", hex: "#9ca3af", images: [] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "Sudaderas",
    subcategory: "Hoodies",
    tags: ["premium", "algodón", "pro"],
    description: "Sudadera premium de algodón de alta densidad, ideal para serigrafía de detalle y bordado industrial.",
    features: ["Algodón 100%", "Costuras reforzadas", "Corte oversized"],
    images: ["/images/products/hoodie-premium.png"],
    isBestseller: true,
  },
  {
    id: "delantal-industrial",
    slug: "delantal-industrial-canvas",
    name: "Delantal Industrial Canvas",
    brand: "WorkPro",
    material: "Canvas 100% Algodón 350gr",
    price: 310,
    colors: [
      { name: "Arena Natural", hex: "#D4B896", images: [] },
      { name: "Negro", hex: "#111111", images: [] },
    ],
    sizes: ["Talla Única"],
    category: "Industrial",
    subcategory: "Delantales",
    tags: ["industrial", "bordado", "canvas"],
    description:
      "Delantal de canvas grueso para uso industrial y gastronómico. Resistente a rozaduras y manchas. Tirantes ajustables con hebillas metálicas de alta durabilidad.",
    features: [
      "Canvas 350gr anti-desgarro",
      "Bolsillos funcionales dobles",
      "Hebillas metálicas reforzadas",
      "Lavable hasta 60°C",
    ],
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
];

// ===========================================
// CLIENT LOGOS (Trust Marquee)
// ===========================================
export const TRUST_CLIENTS = [
  { name: "UABC", logo: "UABC" },
  { name: "CETYS Universidad", logo: "CETYS" },
  { name: "Taylor Farms", logo: "Taylor Farms" },
  { name: "Gobierno de BC", logo: "Gobierno BC" },
  { name: "Coppel", logo: "Coppel" },
  { name: "Smart & Final", logo: "Smart & Final" },
  { name: "Baja Ferries", logo: "Baja Ferries" },
  { name: "ISESALUD", logo: "ISESALUD" },
  { name: "SDSU Tijuana", logo: "SDSU" },
];

// ===========================================
// SERVICES DATA
// ===========================================
export const SERVICES = [
  {
    id: "serigrafia",
    slug: "serigrafia",
    name: "Serigrafía",
    tagline: "Tinta que resiste décadas",
    description:
      "La técnica más resistente para producción masiva. Tintas de alta opacidad que soportan hasta 80 ciclos de lavado industrial. Precisa en cada detalle, implacable en volumen.",
    icon: "🎨",
    technologicalDetail: "Mallas de 110 a 355 hilos/cm². Tintas plastisol y base agua.",
    minQuantity: 24,
    priceRange: "desde $12/pza",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop",
    features: ["Hasta 8 colores", "Alta durabilidad", "Ideal volumen", "DTF disponible"],
    compatible: ["Algodón", "Poliéster", "Mezclas"],
  },
  {
    id: "bordado",
    slug: "bordado",
    name: "Bordado",
    tagline: "Relieve que comunica autoridad",
    description:
      "El bordado computarizado convierte tu logotipo en arquitectura textil tridimensional. Hasta 500,000 puntadas continuas. Cada hilo, una declaración de identidad corporativa.",
    icon: "🧵",
    technologicalDetail: "Máquinas Brother Industrial de 15 cabezales. Hasta 15,000 puntadas/min.",
    minQuantity: 12,
    priceRange: "desde $25/pza",
    image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=900&auto=format&fit=crop",
    features: ["Relieve 3D", "500K puntadas", "Full color", "Digitización incluida"],
    compatible: ["Polos", "Chamarras", "Gorras", "Delantales"],
  },
  {
    id: "impresion-digital",
    slug: "impresion-digital",
    name: "Impresión Digital",
    tagline: "Fotografía sobre tela",
    description:
      "DTF y sublimación para diseños sin límites de color. Gradientes fotográficos, ilustraciones complejas, full-color en una sola pasada. La frontera entre moda y arte corporativo.",
    icon: "🖨️",
    technologicalDetail: "Impresoras DTF de 60cm de ancho. Sublimación hasta 210°C, 60 segundos.",
    minQuantity: 1,
    priceRange: "desde $45/pza",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop",
    features: ["Full-color", "Sin mínimo", "DTF + Sublimación", "Foto-realismo"],
    compatible: ["Poliéster", "Nylon", "Prendas blancas"],
  },
  {
    id: "senaletica",
    slug: "senaletica",
    name: "Señalética",
    tagline: "Orientación con identidad",
    description:
      "Diseño e impresión de sistemas de señalización corporativa. Desde señaléticas de evacuación hasta branding volumétrico. Materiales que cumplen normativas NOM y IMSS.",
    icon: "🚨",
    technologicalDetail: "Vinil fotoluminiscente, acrílico, aluminio dibond. Corte exacto por CNC.",
    minQuantity: 1,
    priceRange: "desde $80/pza",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop",
    features: ["NOM cumple", "Fotoluminiscente", "Exterior/Interior", "Branding 3D"],
    compatible: ["Vinilo", "Acrílico", "Aluminio", "Madera"],
  },
];

// ===========================================
// SOCIAL PROOF TOASTS
// ===========================================
export const SOCIAL_PROOF_TOASTS = [
  "CETYS Universidad acaba de ordenar 200 polos en Azul Marino",
  "Taylor Farms está configurando 150 chamarras industriales",
  "UABC solicitó cotización para 500 gorras bordadas",
  "Smart & Final ordenó 300 delantales canvas esta semana",
];
