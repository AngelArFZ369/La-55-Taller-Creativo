"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ShoppingBag, Tag, CheckCircle, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";
import Link from "next/link";
import { useCatalogStore } from "@/store/catalog.store";
import { useCartStore } from "@/store/cart.store";
import { Product, PRODUCTS } from "@/data/catalog";

export default function ProductDetail({ slug }: { slug: string }) {
  const router = useRouter();
  const { products } = useCatalogStore();
  const { addItem, openCart } = useCartStore();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const p = products.find(p => p.slug === slug || p.id === slug);
    if (p) setProduct(p);
  }, [slug, products]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

  if (!mounted) return null;
  
  if (!product) {
    return (
      <div style={{ height: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h2 className="display-h3" style={{ marginBottom: "16px" }}>Producto no encontrado</h2>
        <button className="btn btn-ghost" onClick={() => router.push("/catalogo")}><ChevronLeft size={16}/> Volver al Catálogo</button>
      </div>
    );
  }

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      size: "M", 
      color: product.colors?.[0]?.name || "Base",
      quantity: 1,
      price: product.price,
      image: product.images[0] || "",
      slug: product.slug,
    });
    openCart();
  };

  return (
    <div className="product-page-premium">
      <div className="container-main">
        {/* Breadcrumb / Back */}
        <nav className="product-nav">
          <Link href="/catalogo" className="back-link">
            <ChevronLeft size={18} /> CATÁLOGO / {product.category.toUpperCase()}
          </Link>
        </nav>

        <div className="product-main-layout">
          {/* LEFT: GALLERY */}
          <div className="product-gallery">
            <div className="gallery-stack">
              {product.images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="gallery-img-container"
                >
                  <img src={img} alt={`${product.name} vision ${i}`} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: INFO (Sticky) */}
          <aside className="product-info-sidebar">
            <div className="info-sticky-content">
              <div className="info-header">
                <div className="brand-badge">{product.brand.toUpperCase()}</div>
                <h1 className="product-title-premium">{product.name.toUpperCase()}</h1>
                <div className="product-price-row">
                  <span className="price-main">${product.price.toLocaleString("es-MX")}</span>
                  {product.originalPrice && <span className="price-old">${product.originalPrice.toLocaleString("es-MX")}</span>}
                </div>
              </div>

              <div className="product-description-premium">
                <p>{product.description}</p>
              </div>

              {/* Technical Specs Table */}
              <div className="specs-container">
                <h3 className="specs-title">ESPECIFICACIONES TÉCNICAS</h3>
                <div className="specs-table">
                  <div className="spec-row">
                    <span className="spec-label">MATERIAL</span>
                    <span className="spec-value">{product.material}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">PESO</span>
                    <span className="spec-value">190 GR/M²</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">CORTE</span>
                    <span className="spec-value">REGULAR FIT</span>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="cta-group">
                <button className="cta-btn primary" onClick={handleAdd}>
                  AÑADIR MUESTRA AL CARRITO <ShoppingBag size={18} />
                </button>
                <Link href="/b2b/configurador" className="cta-btn secondary">
                  COTIZAR VOLUMEN INDUSTRIAL <Zap size={18} />
                </Link>
              </div>

              {/* Guarantees */}
              <div className="guarantees-grid">
                <div className="guarantee-item">
                  <ShieldCheck size={16} /> <span>CALIDAD GARANTIZADA</span>
                </div>
                <div className="guarantee-item">
                  <Globe size={16} /> <span>ENVÍO A TODO MÉXICO</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <h2 className="related-title italic text-italic">TAMBIÉN TE PUEDE INTERESAR</h2>
            <div className="related-grid">
              {relatedProducts.map(p => (
                <Link href={`/catalogo/${p.slug}`} key={p.id} className="related-card">
                  <div className="related-img">
                    <img src={p.images[0]} alt={p.name} />
                  </div>
                  <div className="related-info">
                    <h4>{p.name}</h4>
                    <p>${p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <style jsx global>{`
        .product-page-premium {
          padding-top: 100px;
          padding-bottom: 100px;
          background: #fff;
        }

        .product-nav { margin-bottom: 40px; }
        .back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 800;
          font-size: 0.75rem;
          color: #000;
          text-decoration: none;
          letter-spacing: 0.1em;
        }
        .back-link:hover { text-decoration: underline; }

        .product-main-layout {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 80px;
          align-items: start;
        }

        .gallery-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .gallery-img-container {
          background: #f7f7f7;
          aspect-ratio: 4/5;
          overflow: hidden;
        }
        .gallery-img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .product-info-sidebar {
          position: sticky;
          top: 120px;
        }

        .brand-badge {
          display: inline-block;
          background: #000;
          color: #fff;
          padding: 4px 10px;
          font-weight: 800;
          font-size: 0.65rem;
          margin-bottom: 15px;
          letter-spacing: 0.1em;
        }

        .product-title-premium {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 900;
          font-style: italic;
          font-size: 2.8rem;
          line-height: 1;
          margin-bottom: 15px;
          letter-spacing: -0.04em;
        }

        .product-price-row {
          display: flex;
          align-items: baseline;
          gap: 15px;
          margin-bottom: 30px;
        }
        .price-main { font-weight: 800; font-size: 1.5rem; }
        .price-old { color: #888; text-decoration: line-through; font-size: 1.1rem; }

        .product-description-premium {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #444;
          margin-bottom: 40px;
        }

        .specs-container {
          border-top: 1px solid #000;
          padding-top: 20px;
          margin-bottom: 40px;
        }
        .specs-title {
          font-weight: 800;
          font-size: 0.8rem;
          margin-bottom: 20px;
          letter-spacing: 0.05em;
        }
        .specs-table { display: flex; flex-direction: column; gap: 12px; }
        .spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          border-bottom: 1px solid #eee;
          padding-bottom: 8px;
        }
        .spec-label { font-weight: 700; color: #888; }
        .spec-value { font-weight: 800; color: #000; }

        .cta-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 40px;
        }
        .cta-btn {
          width: 100%;
          padding: 18px;
          border: 1px solid #000;
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: 0.2s;
          text-decoration: none;
        }
        .cta-btn.primary { background: #000; color: #fff; }
        .cta-btn.primary:hover { background: #333; }
        .cta-btn.secondary { background: #fff; color: #000; }
        .cta-btn.secondary:hover { background: #000; color: #fff; }

        .guarantees-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #666;
        }

        .related-section {
          margin-top: 120px;
          border-top: 2px solid #000;
          padding-top: 60px;
        }
        .related-title {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 800;
          font-size: 1.5rem;
          margin-bottom: 40px;
        }
        .related-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .related-card {
          text-decoration: none;
          color: #000;
        }
        .related-img {
          aspect-ratio: 4/5;
          background: #f7f7f7;
          margin-bottom: 12px;
          overflow: hidden;
        }
        .related-img img { width: 100%; height: 100%; object-fit: cover; transition: 0.3s; }
        .related-card:hover .related-img img { transform: scale(1.05); }
        .related-info h4 { font-weight: 800; font-size: 0.85rem; margin-bottom: 5px; }
        .related-info p { font-weight: 500; font-size: 0.85rem; color: #666; }

        @media (max-width: 1024px) {
          .product-main-layout { grid-template-columns: 1fr; }
          .product-info-sidebar { position: static; }
          .related-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
