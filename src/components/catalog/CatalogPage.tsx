"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Search, X, ShoppingBag, ArrowRight, Activity, ChevronLeft, ChevronRight, Info } from "lucide-react";
import Link from "next/link";
import { useCatalogStore } from "@/store/catalog.store";
import { useCartStore } from "@/store/cart.store";
import type { Product } from "@/data/catalog";

/* --- ANIMATION VARIANTS (WATERFALL/CASCADE) --- */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
} as const;

/* --- 01. PRODUCT CARD (Collection) --- */
function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const { addItem, openCart } = useCartStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      size: "M",
      color: product.colors[0]?.name || "Negro",
      quantity: 1,
      price: product.price,
      image: product.images[0] || "",
      slug: product.slug,
    });
    openCart();
  };

  return (
    <motion.div variants={itemVariants}>
      <Link href={`/catalogo/${product.slug}`} className="standard-card">
        <div 
          className="card-inner"
          onMouseEnter={() => { setHovered(true); if (product.images.length > 1) setImgIdx(1); }}
          onMouseLeave={() => { setHovered(false); setImgIdx(0); }}
        >
          <div className="img-holder">
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIdx}
                src={product.images[imgIdx] || product.images[0]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
            
            <div className="card-top-badges">
              {product.isNew && <span className="badge-new">NEW</span>}
            </div>

            <AnimatePresence>
              {hovered && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="quick-add-btn"
                  onClick={handleQuickAdd}
                >
                  <ShoppingBag size={14} /> ADICIONAR (+1)
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <div className="card-info">
            <h3 className="card-name">{product.name}</h3>
            <div className="card-price-row">
              <span className="price">${product.price}</span>
              <span className="tech-info">{product.material.split(' ')[0]}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* --- 02. HERO TRIPLE CAROUSEL (3 VISIBLE / SHIFTING) --- */
function HeroTripleCarousel({ products }: { products: Product[] }) {
  const [index, setIndex] = useState(0);
  const visibleCount = 3;
  
  // We want to show 3 products. When we click next, we shift the window.
  const next = () => {
    setIndex((prev) => (prev + 1) % products.length);
  };
  const prev = () => {
    setIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [products.length]);

  // Get the 3 items starting from index
  const getVisibleItems = () => {
    const items = [];
    for (let i = 0; i < visibleCount; i++) {
      items.push(products[(index + i) % products.length]);
    }
    return items;
  };

  const visibleItems = getVisibleItems();

  return (
    <section className="hero-triple-section">
      <div className="triple-wrapper">
        <div className="carousel-track">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{
                  layout: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  x: { type: "spring", stiffness: 300, damping: 30 }
                }}
                className="triple-slide"
              >
                <Link href={`/catalogo/${item.slug}`} className="slide-link-v5">
                  <div className="slide-image-v5">
                    <img src={item.images[0]} alt={item.name} />
                    <div className="overlay-v5" />
                  </div>
                  <div className="slide-content-v5">
                    <h2 className="title-v5">{item.name.toUpperCase()}</h2>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <button className="nav-arrow left" onClick={prev} aria-label="Anterior">
          <ChevronLeft size={32} />
        </button>
        <button className="nav-arrow right" onClick={next} aria-label="Siguiente">
          <ChevronRight size={32} />
        </button>
        
        <div className="indicator-strip">
          <div className="progress-bar">
            <motion.div 
              className="fill"
              initial={false}
              animate={{ width: `${((index + 1) / products.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}


/* --- 03. DIAGNOSTIC MARQUEE --- */
function DiagnosticMarquee() {
  const words = ["LA_55_DIV", "TECH_SPEC", "ISO_9001", "KINETIC_DRY", "INDUSTRIAL_A+", "RDR_READY", "B2B_OPT", "PRO_WEAR"];
  return (
    <div className="diag-marquee-v5">
      <div className="marquee-content">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="marquee-track">
            {words.map(w => (
              <span key={w} className="marquee-word"><Activity size={10}/> {w}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* --- MAIN CATALOG PAGE --- */
export function CatalogPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedBrand, setSelectedBrand] = useState("Todas");
  const { products, categories, brands } = useCatalogStore();
  
  const displayCategories = ["Todos", ...categories];
  const displayBrands = ["Todas", ...brands];

  const newArrivals = useMemo(() => products.filter(p => p.isNew || p.isBestseller), [products]);

  const filtered = useMemo(() => {
    let result = products;
    if (selectedCategory !== "Todos") result = result.filter((p) => p.category === selectedCategory);
    if (selectedBrand !== "Todas") result = result.filter((p) => p.brand === selectedBrand);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || p.material.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, selectedCategory, selectedBrand, products]);

  return (
    <motion.div 
      className="catalog-page-v5"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* 01. HERO TRIPLE CAROUSEL */}
      <HeroTripleCarousel products={newArrivals} />

      {/* 02. MARQUEE */}
      <DiagnosticMarquee />

      {/* 03. FULL COLLECTION SECTION */}
      <section id="collection" className="collection-section-v5">
        <div className="container-main">
          
          <motion.div className="header-v5" variants={itemVariants}>
            <div className="title-area">
              <h1 className="main-title">COLECCIÓN COMPLETA</h1>
              <div className="active-labels">
                {selectedCategory !== "Todos" && <div className="label-chip">{selectedCategory} <X size={12} onClick={() => setSelectedCategory("Todos")}/></div>}
                {selectedBrand !== "Todas" && <div className="label-chip">{selectedBrand} <X size={12} onClick={() => setSelectedBrand("Todas")}/></div>}
              </div>
            </div>
            <div className="units-box">
              <span className="count">{filtered.length}</span>
              <span className="text">RECORDS_FOUND</span>
            </div>
          </motion.div>

          <div className="layout-v5">
            {/* Sidebar Cascade */}
            <aside className="sidebar-v5">
              <motion.div className="search-v5" variants={itemVariants}>
                <Search size={16} />
                <input 
                  placeholder="ENCONTRAR PRODUCTO..." 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)}
                />
              </motion.div>

              <motion.div className="filter-group" variants={itemVariants}>
                <div className="group-list">
                  {displayCategories.map(cat => (
                    <button 
                      key={cat} 
                      className={`filter-link ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat.toUpperCase()}
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div className="filter-group" variants={itemVariants}>
                <div className="group-list">
                  {displayBrands.map(brand => (
                    <button 
                      key={brand} 
                      className={`filter-link ${selectedBrand === brand ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(brand)}
                    >
                      {brand.toUpperCase()}
                    </button>
                  ))}
                </div>
              </motion.div>
            </aside>

            {/* Grid Area Waterfall */}
            <div className="grid-area-v5">
              <motion.div 
                className="product-grid-v5"
                variants={containerVariants}
              >
                <AnimatePresence>
                  {filtered.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </AnimatePresence>
              </motion.div>

              {filtered.length === 0 && (
                <motion.div className="no-results-v5" variants={itemVariants}>
                  <Info size={40} />
                  <h3>NULL_RESULTS</h3>
                  <p>Reset filters to re-establish the connection.</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .catalog-page-v5 {
          background: #fff;
          color: #000;
          padding-top: 0;
          overflow-x: hidden;
          font-family: 'Inter', sans-serif;
        }

        /* --- HERO TRIPLE CAROUSEL --- */
        .hero-triple-section {
          height: 85vh;
          background: #000;
          position: relative;
          overflow: hidden;
        }

        .triple-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .carousel-track {
          display: flex;
          width: 100%;
          height: 100%;
          gap: 1px;
          background: #111;
        }

        .triple-slide {
          flex: 0 0 calc(100% / 3);
          height: 100%;
          position: relative;
          background: #000;
          overflow: hidden;
        }

        .slide-link-v5 { display: block; height: 100%; text-decoration: none; color: #fff; }
        
        .slide-image-v5 { position: absolute; inset: 0; z-index: 1; }
        .slide-image-v5 img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
          transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .triple-slide:hover .slide-image-v5 img { opacity: 0.9; transform: scale(1.05); }
        
        .overlay-v5 {
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 60%);
        }

        .slide-content-v5 {
          position: absolute;
          inset: 0;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          z-index: 2;
        }

        .index-v5 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.2em;
          margin-bottom: 12px;
          display: block;
          opacity: 0.5;
        }

        .title-v5 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.5rem, 3vw, 2.8rem);
          font-weight: 800;
          line-height: 1;
          margin-bottom: 25px;
          letter-spacing: -0.03em;
        }

        .meta-v5 {
          display: flex;
          gap: 30px;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 20px;
        }

        .price-v5, .tech-v5 { display: flex; flex-direction: column; gap: 4px; }
        .price-v5 span, .tech-v5 span { font-size: 0.6rem; font-weight: 800; opacity: 0.4; letter-spacing: 0.1em; }

        /* Navigation */
        .nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 60px;
          height: 100px;
          background: rgba(0,0,0,0.3);
          backdrop-filter: blur(5px);
          border: none;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
        }
        .nav-arrow:hover { background: #fff; color: #000; }
        .nav-arrow.left { left: 0; border-radius: 0 8px 8px 0; }
        .nav-arrow.right { right: 0; border-radius: 8px 0 0 8px; }

        .indicator-strip {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: rgba(255,255,255,0.1);
          z-index: 10;
        }
        .progress-bar { width: 100%; height: 100%; position: relative; }
        .progress-bar .fill {
          height: 100%;
          background: #fff;
          width: 0;
          transition: width 0.3s ease;
        }


        /* --- MARQUEE --- */
        .diag-marquee-v5 {
          background: #000;
          color: #fff;
          padding: 12px 0;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          border-bottom: 1px solid #111;
        }
        .marquee-content { display: flex; white-space: nowrap; }
        .marquee-track { display: flex; animation: marquee 30s linear infinite; }
        .marquee-word { margin-right: 50px; display: flex; align-items: center; gap: 10px; font-weight: 600; opacity: 0.5; font-size: 0.7rem; letter-spacing: 0.05em; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }

        /* --- COLLECTION AREA --- */
        .collection-section-v5 { padding: 80px 0; }
        .header-v5 {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
          border-bottom: 2px solid #eee;
          padding-bottom: 24px;
        }
        .main-title { 
          font-family: 'Space Grotesk', sans-serif; 
          font-weight: 800; 
          font-size: clamp(2rem, 5vw, 4rem); 
          letter-spacing: -0.02em; 
          line-height: 1;
        }
        .units-box { text-align: right; }
        .units-box .count { display: block; font-size: 2.5rem; font-weight: 800; line-height: 1; font-family: 'Space Grotesk', sans-serif; }
        .units-box .text { font-size: 0.7rem; font-weight: 600; color: #888; letter-spacing: 0.1em; }
        .active-labels { display: flex; gap: 8px; margin-top: 15px; }
        .label-chip { background: #f4f4f4; padding: 6px 14px; font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 8px; border-radius: 100px; }

        /* LAYOUT */
        .layout-v5 { display: grid; grid-template-columns: 280px 1fr; gap: 80px; }
        
        .sidebar-v5 { position: sticky; top: 120px; height: fit-content; }
        .search-v5 {
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #eee;
          padding: 14px 18px;
          margin-bottom: 48px;
          border-radius: 8px;
          transition: border-color 0.2s;
        }
        .search-v5:focus-within { border-color: #000; }
        .search-v5 input { border: none; outline: none; width: 100%; font-weight: 500; font-family: 'Inter', sans-serif; font-size: 0.9rem; }
        
        .filter-group { margin-bottom: 40px; }
        .group-label { font-weight: 700; font-size: 0.75rem; margin-bottom: 20px; color: #888; letter-spacing: 0.1em; text-transform: uppercase; }
        .group-list { display: flex; flex-direction: column; gap: 8px; }
        .filter-link {
          background: none;
          border: none;
          text-align: left;
          font-weight: 500;
          font-size: 0.9rem;
          padding: 8px 0;
          cursor: pointer;
          color: #666;
          display: flex;
          justify-content: space-between;
          transition: 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .filter-link span { font-weight: 400; opacity: 0.4; }
        .filter-link:hover { color: #000; transform: translateX(4px); }
        .filter-link.active { color: #000; font-weight: 700; border-left: 2px solid #000; padding-left: 15px; }

        /* GRID */
        .product-grid-v5 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
        .img-holder { aspect-ratio: 4/5; background: #f9f9f9; position: relative; overflow: hidden; margin-bottom: 20px; border-radius: 8px; }
        .img-holder img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .standard-card:hover .img-holder img { transform: scale(1.05); }
        
        .quick-add-btn {
          position: absolute;
          bottom: 16px;
          left: 16px;
          right: 16px;
          background: #fff;
          color: #000;
          border: 1px solid #eee;
          padding: 14px;
          font-weight: 700;
          font-size: 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-radius: 6px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          font-family: 'Inter', sans-serif;
        }
        .quick-add-btn:hover { background: #000; color: #fff; border-color: #000; }

        .card-name { font-weight: 700; font-size: 1.1rem; margin-bottom: 8px; color: #111; font-family: 'Inter', sans-serif; }
        .card-price-row { display: flex; align-items: baseline; gap: 12px; }
        .price { font-weight: 700; font-size: 1rem; color: #000; }
        .tech-info { font-family: 'Inter', sans-serif; font-size: 0.8rem; color: #999; font-weight: 500; }

        @media (max-width: 1400px) {
          .product-grid-v5 { gap: 24px; }
          .layout-v5 { gap: 40px; }
        }
        @media (max-width: 1200px) {
          .product-grid-v5 { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 900px) {
          .layout-v5 { grid-template-columns: 1fr; }
          .sidebar-v5 { position: static; margin-bottom: 60px; }
          .triple-grid { grid-template-columns: 1fr; }
          .triple-card:not(:first-child) { display: none; }
          .hero-triple-section { height: 60vh; }
          .product-grid-v5 { grid-template-columns: 1fr; }
        }
      `}</style>
    </motion.div>
  );
}
