"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import ShinyText from "@/components/ui/ShinyText";

const NAV_LINKS = [
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Serigrafía", href: "/servicios/serigrafia", desc: "Tinta que resiste décadas" },
      { label: "Bordado", href: "/servicios/bordado", desc: "Relieve que comunica autoridad" },
      { label: "Impresión Digital", href: "/servicios/impresion-digital", desc: "Fotografía sobre tela" },
      { label: "Señalética", href: "/servicios/senaletica", desc: "Orientación con identidad" },
      { label: "Diseño Gráfico", href: "/servicios/diseno", desc: "Identidad que vende" },
      { label: "Desarrollo Web", href: "/servicios/desarrollo-web", desc: "Ecosistemas Next.js" },
    ],
  },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { itemCount, openCart } = useCartStore();
  const count = itemCount();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const hasLoaded = typeof window !== 'undefined' && sessionStorage.getItem("la55_initial_load");
    const isLoadingActive = typeof document !== 'undefined' && document.documentElement.classList.contains("loading-active");

    if (hasLoaded || !isLoadingActive) {
      setIsReady(true);
      return;
    }

    const handleReveal = () => setIsReady(true);
    window.addEventListener("iris-reveal-start", handleReveal);
    return () => window.removeEventListener("iris-reveal-start", handleReveal);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isTransparentHero =
    pathname === "/" ||
    pathname === "/catalogo" ||
    pathname.startsWith("/servicios") ||
    pathname === "/nosotros" ||
    pathname === "/contacto";

  return (
    <header
      role="banner"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 400ms cubic-bezier(0.76, 0, 0.24, 1)",
        background: scrolled
          ? "rgba(255,255,255,0.95)"
          : isTransparentHero
          ? "linear-gradient(to bottom, rgba(10, 15, 26, 0.4) 0%, rgba(10, 15, 26, 0) 100%)"
          : "rgba(255,255,255,0.98)",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid #E5E7EB" : "none",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.06)" : "none",
        transform: isReady ? "translateY(0)" : "translateY(-100%)",
        opacity: isReady ? 1 : 0,
      }}
    >
      <div className="container-main">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: scrolled ? "60px" : "80px",
            transition: "height 300ms",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="La 55 Taller Creativo — Inicio"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: scrolled ? "48px" : "64px",
                height: scrolled ? "48px" : "64px",
                position: "relative",
                transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <img
                src="/logo-la55.png"
                alt="La 55 Taller Creativo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: scrolled ? "none" : "drop-shadow(0 0 8px rgba(0,0,0,0.3))",
                }}
              />
            </div>
            <div className="hidden lg:block">
              <ShinyText
                text="LA 55 TALLER CREATIVO"
                disabled={false}
                speed={3}
                className="font-bold tracking-tighter"
                color={scrolled || !isTransparentHero ? "#0056D2" : "#FFFFFF"}
                shineColor={scrolled || !isTransparentHero ? "#60A5FA" : "#93C5FD"}
                spread={100}
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Navegación principal"
            style={{ display: "flex", alignItems: "center", gap: "4px" }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                style={{ position: "relative" }}
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  aria-haspopup={!!link.children}
                  aria-expanded={activeDropdown === link.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                    color: scrolled || !isTransparentHero ? "var(--text-main)" : "rgba(255,255,255,0.9)",
                    textDecoration: "none",
                    transition: "all 200ms",
                    backgroundColor:
                      pathname.startsWith(link.href) && link.href !== "/"
                        ? (scrolled || !isTransparentHero ? "rgba(0,86,210,0.08)" : "rgba(255,255,255,0.1)")
                        : "transparent",
                  }}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      size={14}
                      style={{
                        transform: activeDropdown === link.label ? "rotate(180deg)" : "none",
                        transition: "transform 200ms",
                      }}
                    />
                  )}
                </Link>

                {/* Mega dropdown */}
                <AnimatePresence>
                  {link.children && activeDropdown === link.label && (
                    <motion.div
                      ref={dropdownRef}
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 8px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: scrolled || !isTransparentHero ? "white" : "#111827",
                        border: scrolled || !isTransparentHero ? "1px solid var(--border-base)" : "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "12px",
                        padding: "8px",
                        minWidth: "260px",
                        boxShadow: scrolled || !isTransparentHero ? "0 20px 60px rgba(0,0,0,0.12)" : "0 20px 60px rgba(0,0,0,0.4)",
                        zIndex: 100,
                      }}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          style={{
                            display: "block",
                            padding: "12px 16px",
                            borderRadius: "8px",
                            textDecoration: "none",
                            transition: "background 150ms",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = scrolled || !isTransparentHero ? "var(--bg-secondary)" : "rgba(255,255,255,0.05)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <div
                            style={{
                              fontSize: "0.9rem",
                              fontWeight: "600",
                              color: scrolled || !isTransparentHero ? "var(--text-main)" : "white",
                              marginBottom: "2px",
                            }}
                          >
                            {child.label}
                          </div>
                          <div style={{ fontSize: "0.8rem", color: scrolled || !isTransparentHero ? "var(--text-muted)" : "rgba(255,255,255,0.5)" }}>
                            {child.desc}
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Link
              href="/b2b/configurador"
              className="btn btn-primary btn-sm hidden md:inline-flex"
              id="header-cta-b2b"
              aria-label="Cotizar para empresas"
            >
              Cotizar B2B
            </Link>

            <button
              onClick={openCart}
              id="header-cart-btn"
              aria-label={`Carrito de compras, ${count} artículos`}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                border: "none",
                background: "transparent",
                color: scrolled || !isTransparentHero ? "var(--text-main)" : "white",
                cursor: "pointer",
                transition: "background 200ms",
              }}
            >
              <ShoppingBag size={20} />
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    position: "absolute",
                    top: "4px",
                    right: "4px",
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "var(--accent-primary)",
                    color: "white",
                    fontSize: "10px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {count}
                </motion.span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                border: "none",
                background: "transparent",
                color: scrolled || !isTransparentHero ? "var(--text-main)" : "white",
                cursor: "pointer",
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: scrolled || !isTransparentHero ? "white" : "#0A0F1A",
              borderTop: scrolled || !isTransparentHero ? "1px solid var(--border-base)" : "1px solid rgba(255,255,255,0.1)",
              overflow: "hidden",
            }}
          >
            <div className="container-main" style={{ paddingTop: "16px", paddingBottom: "24px" }}>
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      display: "block",
                      padding: "14px 0",
                      borderBottom: scrolled || !isTransparentHero ? "1px solid var(--border-base)" : "1px solid rgba(255,255,255,0.1)",
                      fontSize: "1.1rem",
                      fontWeight: "600",
                      color: scrolled || !isTransparentHero ? "var(--text-main)" : "white",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div style={{ paddingLeft: "16px" }}>
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          style={{
                            display: "block",
                            padding: "10px 0",
                            fontSize: "0.95rem",
                            color: scrolled || !isTransparentHero ? "var(--text-muted)" : "rgba(255,255,255,0.6)",
                            textDecoration: "none",
                            borderBottom: scrolled || !isTransparentHero ? "1px solid var(--bg-secondary)" : "1px solid rgba(255,255,255,0.05)",
                          }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/b2b/configurador" className="btn btn-primary" style={{ marginTop: "20px", width: "100%" }}>
                Cotizar para mi empresa
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
