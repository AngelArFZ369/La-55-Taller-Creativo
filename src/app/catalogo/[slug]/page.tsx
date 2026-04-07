import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import ProductDetail from "@/components/catalog/ProductDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Producto — La 55 Taller" };

  return {
    title: `${product.name} — ${product.brand} | La 55 Taller`,
    description: product.description,
    openGraph: {
      title: `${product.name} — ${product.brand}`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  return (
    <>
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: product.name,
              description: product.description,
              brand: { "@type": "Brand", name: product.brand },
              offers: {
                "@type": "Offer",
                price: product.price,
                priceCurrency: "MXN",
                availability: "https://schema.org/InStock",
              },
              image: product.images,
             }),
          }}
        />
      )}
      <ProductDetail slug={slug} />
    </>
  );
}
