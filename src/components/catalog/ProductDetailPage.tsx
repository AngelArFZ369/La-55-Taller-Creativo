"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Zap, ChevronRight, CheckCircle, Info, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import type { Product } from "@/data/catalog";

interface Props {
  product: Product;
  related: Product[];
}

export function ProductDetailPage({ product, related }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      id: product.id,
      name: product.name,
      size: selectedSize,
      color: selectedColor.name,
      quantity,
      price: product.price,
      image: product.images[0],
      slug: product.slug,
    });
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
    openCart();
  };

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Breadcrumbs */}
      <div
        style={{
          background: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border-base)",
          padding: "12px 0",
        }}
      >
        <div className="container-main">
          <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
              Inicio
            </Link>
            <ChevronRight size={14} color="var(--text-muted)" />
            <Link href="/catalogo" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
              Catálogo
            </Link>
            <ChevronRight size={14} color="var(--text-muted)" />
            <span style={{ color: "var(--text-main)", fontWeight: "500" }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main PDP Split */}
      <section style={{ background: "white" }} className="section-gap">
        <div className="container-main">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "start",
            }}
            className="pdp-grid"
          >
            {/* Left: Gallery */}
            <div style={{ position: "sticky", top: "100px" }} className="pdp-gallery">
              {/* Main image */}
              <div
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  background: "var(--bg-secondary)",
                  marginBottom: "12px",
                  cursor: "zoom-in",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={product.images[activeImg] || product.images[0]}
                    alt={`${product.name} — Vista ${activeImg + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </AnimatePresence>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div style={{ display: "flex", gap: "8px" }}>
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      aria-label={`Ver imagen ${i + 1}`}
                      style={{
                        width: "72px",
                        height: "72px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: i === activeImg ? "2px solid var(--accent-primary)" : "2px solid transparent",
                        cursor: "pointer",
                        padding: 0,
                        background: "var(--bg-secondary)",
                        transition: "border-color 200ms",
                      }}
                    >
                      <img
                        src={img}
                        alt={`Miniatura ${i + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Buy Box */}
            <div>
              {/* Brand + Category */}
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <span className="badge badge-dark">{product.brand}</span>
                <span className="badge" style={{ background: "var(--bg-secondary)", color: "var(--text-muted)" }}>
                  {product.category}
                </span>
                {product.isNew && <span className="badge badge-green">Nuevo</span>}
              </div>

              <h1
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: "700",
                  fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                  letterSpacing: "-0.02em",
                  marginBottom: "8px",
                  lineHeight: "1.15",
                }}
              >
                {product.name}
              </h1>

              <p style={{ color: "var(--text-muted)", marginBottom: "24px", lineHeight: "1.6" }}>
                {product.material}
              </p>

              {/* Price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "32px" }}>
                <span
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: "700",
                    fontSize: "2.2rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  ${product.price.toLocaleString("es-MX")}
                </span>
                {product.originalPrice && (
                  <span
                    style={{
                      fontSize: "1.1rem",
                      color: "var(--text-muted)",
                      textDecoration: "line-through",
                    }}
                  >
                    ${product.originalPrice.toLocaleString("es-MX")}
                  </span>
                )}
                <span className="label-caps" style={{ color: "var(--text-muted)" }}>
                  MXN / pza
                </span>
              </div>

              <div className="divider" style={{ margin: "24px 0" }} />

              {/* Color selector */}
              <div style={{ marginBottom: "28px" }}>
                <p
                  style={{
                    fontWeight: "600",
                    marginBottom: "12px",
                    fontSize: "0.95rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Color:{" "}
                  <span style={{ fontWeight: "400", color: "var(--text-muted)" }}>
                    {selectedColor.name}
                  </span>
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Color ${color.name}`}
                      aria-pressed={selectedColor.name === color.name}
                      title={color.name}
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: color.hex,
                        border: "2px solid",
                        borderColor: selectedColor.name === color.name ? "var(--accent-primary)" : "transparent",
                        boxShadow: selectedColor.name === color.name ? `0 0 0 2px white, 0 0 0 4px var(--accent-primary)` : "0 1px 4px rgba(0,0,0,0.15)",
                        cursor: "pointer",
                        transition: "all 200ms",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Size selector */}
              <div style={{ marginBottom: "32px" }}>
                <p style={{ fontWeight: "600", marginBottom: "12px", fontSize: "0.95rem" }}>
                  Talla:{" "}
                  {!selectedSize && (
                    <span style={{ fontWeight: "400", color: "var(--error)", fontSize: "0.85rem" }}>
                      Selecciona una talla
                    </span>
                  )}
                </p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      aria-label={`Talla ${size}`}
                      aria-pressed={selectedSize === size}
                      id={`size-btn-${size}`}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "var(--radius-btn)",
                        border: "1.5px solid",
                        borderColor:
                          selectedSize === size ? "var(--accent-primary)" : "var(--border-base)",
                        background: selectedSize === size ? "var(--accent-primary)" : "white",
                        color: selectedSize === size ? "white" : "var(--text-main)",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer",
                        transition: "all 200ms",
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
                <motion.button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  id="pdp-add-to-cart"
                  whileTap={{ scale: 0.95 }}
                  style={{
                    flex: 1,
                    padding: "16px 24px",
                    borderRadius: "var(--radius-btn)",
                    border: "none",
                    background: selectedSize ? "var(--accent-primary)" : "#9CA3AF",
                    color: "white",
                    fontWeight: "700",
                    fontSize: "1rem",
                    cursor: selectedSize ? "pointer" : "not-allowed",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    fontFamily: "Inter, sans-serif",
                    transition: "background 200ms",
                  }}
                >
                  <ShoppingBag size={18} />
                  {addedAnimation ? "¡Agregado! ✓" : "Añadir 1 Pza"}
                </motion.button>

                <Link
                  href={`/b2b/configurador?product=${product.slug}`}
                  id="pdp-quote-volume"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "16px 20px",
                    borderRadius: "var(--radius-btn)",
                    border: "1.5px solid var(--border-base)",
                    textDecoration: "none",
                    color: "var(--text-main)",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    whiteSpace: "nowrap",
                    transition: "all 200ms",
                    background: "white",
                  }}
                >
                  <Zap size={16} />
                  Cotizar Volumen
                </Link>
              </div>

              {/* Accordions */}
              <div style={{ borderTop: "1px solid var(--border-base)", marginTop: "12px" }}>
                <ProductAccordion title="Descripción del Producto" defaultOpen={true}>
                  <p>{product.description}</p>
                </ProductAccordion>
                <ProductAccordion title="Especificaciones Técnicas">
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", padding: 0, margin: 0 }}>
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          fontSize: "0.9rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        <CheckCircle size={14} color="var(--success)" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </ProductAccordion>
                <ProductAccordion title="Guías de Envíos y Entregas">
                  <p>
                    Las entregas regulares toman entre 3 a 5 días hábiles a todo México.
                    Para envíos de alto volumen B2B, nuestro equipo de logística coordinará
                    la fecha exacta contigo después del proceso de producción.
                  </p>
                </ProductAccordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ background: "var(--bg-secondary)", padding: "80px 0" }}>
          <div className="container-main">
            <h2
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontWeight: "700",
                fontSize: "1.8rem",
                marginBottom: "40px",
              }}
            >
              También te puede interesar
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
              }}
              className="related-grid"
            >
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/catalogo/${p.slug}`}
                  style={{
                    display: "block",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "white",
                    border: "1px solid var(--border-base)",
                    textDecoration: "none",
                    transition: "all 300ms",
                  }}
                >
                  <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: "16px" }}>
                    <p style={{ fontWeight: "600", marginBottom: "4px", color: "var(--text-main)" }}>
                      {p.name}
                    </p>
                    <p style={{ color: "var(--accent-primary)", fontWeight: "700" }}>
                      ${p.price.toLocaleString("es-MX")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .pdp-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .pdp-gallery {
            position: static !important;
          }
          .related-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

function ProductAccordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid var(--border-base)" }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", background: "transparent", border: "none", cursor: "pointer", fontWeight: "600", color: "var(--text-main)", fontSize: "0.95rem" }}
      >
        {title}
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
           <ChevronDown size={18} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
              <div style={{ paddingBottom: "16px", color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6" }}>
                 {children}
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
