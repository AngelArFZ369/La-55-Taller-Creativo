"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle, Zap } from "lucide-react";

const APPLICATIONS = [
  {
    name: "Uniformes Ejecutivos",
    desc: "Polo o camisa con logo bordado en pecho izquierdo. La técnica preferida para C-Level y representantes de cuenta.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop",
    badge: "Corporativo",
    detail: "3D hasta 8mm · 15k pts/min · Entrega 5–7 días",
  },
  {
    name: "Gorras y Headwear",
    desc: "El bordado estructurado en frente y lateral de gorra. Curvado 3D automático para superficies convexas.",
    img: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=600&auto=format&fit=crop",
    badge: "Promotional",
    detail: "Curvado 3D · Foam posible · Mín. 12 pzas",
  },
  {
    name: "Parches y Apliques",
    desc: "Parche independiente bordado sobre tela twill. Termoadherible o con velcro. Distribución modular del branding.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop",
    badge: "Modular",
    detail: "Hasta 10×10cm · Velcro/termo · Full color",
  },
  {
    name: "Overoles Industriales",
    desc: "Logo y credencial de área en poliéster/denim pesado. Hilo Polyfix resistente a vapores y solventes industriales.",
    img: "https://images.unsplash.com/photo-1622629797619-c100e3e67e2e?w=600&auto=format&fit=crop",
    badge: "Industrial",
    detail: "Hilo Polyfix · Anti-solvente · NOM compatible",
  },
];

const TECH_SPECS = [
  { key: "Máquinas", val: "6 bordadoras computarizadas de 15 cabezales Brother BAS-342G" },
  { key: "Velocidad máxima", val: "15,000 puntadas / minuto por cabezal" },
  { key: "Capacidad", val: "90 prendas simultáneas por corrida" },
  { key: "Rango de puntadas", val: "500 – 500,000 puntadas por diseño" },
  { key: "Resolución", val: "0.1mm de precisión en posicionamiento X/Y" },
  { key: "Hilos disponibles", val: "+400 colores Madeira Polyneon + Hilos metálicos" },
  { key: "Formatos de arte", val: ".DST, .EMB, .EXP · Digitización incluida en pedidos 50+ pzas" },
  { key: "Mínimo de producción", val: "12 piezas por diseño" },
];

const PRICE_TIERS_BORDADO = [
  { min: 12,  label: "Básico",      pricePerUnit: 62,  puntadas: "≤20,000" },
  { min: 50,  label: "Empresa",     pricePerUnit: 45,  puntadas: "≤30,000" },
  { min: 100, label: "Corporativo", pricePerUnit: 35,  puntadas: "≤50,000" },
  { min: 250, label: "Industrial",  pricePerUnit: 28,  puntadas: "Ilimitadas" },
];

export function BordadoPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeApp, setActiveApp] = useState(0);
  const [qty, setQty] = useState(50);
  const [puntadas, setPuntadas] = useState(15000);

  const getPrecio = () => {
    const tier = [...PRICE_TIERS_BORDADO].reverse().find((t) => qty >= t.min) || PRICE_TIERS_BORDADO[0];
    const puntadasExtra = Math.max(0, puntadas - 20000);
    const extraCost = puntadasExtra > 0 ? (puntadasExtra / 1000) * 0.8 : 0;
    return { pricePerUnit: tier.pricePerUnit + extraCost, tier };
  };

  const { pricePerUnit, tier } = getPrecio();
  const total = qty * pricePerUnit;

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=1920&auto=format&fit=crop&q=80"
            alt="Bordado computarizado de cerca"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,15,26,0.95) 0%, rgba(10,15,26,0.6) 60%, transparent 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}>
          <div className="container-main" style={{ paddingTop: "80px" }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Bordado Computarizado</span>
            </nav>

            {/* Premium badge — Anchoring */}
            <div
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "6px 14px",
                background: "rgba(255,215,0,0.12)",
                border: "1px solid rgba(255,215,0,0.25)",
                borderRadius: "100px",
                marginBottom: "24px",
              }}
            >
              <span style={{ fontSize: "14px" }}>⭐</span>
              <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#FCD34D", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Técnica Premium — Mayor valor percibido
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="display-h1"
              style={{ color: "white", maxWidth: "700px", marginBottom: "16px" }}
            >
              Bordado
              <br />
              Computarizado.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{ fontStyle: "italic", color: "#FCD34D", fontSize: "1.3rem", fontWeight: "600", marginBottom: "20px" }}
            >
              "Una puntada habla más que mil palabras impresas."
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="body-lg"
              style={{ color: "rgba(255,255,255,0.6)", maxWidth: "520px", marginBottom: "48px", lineHeight: "1.7" }}
            >
              Relieve tridimensional. Hilos Madeira Polyneon en +400 colores. Hasta 500,000 puntadas por diseño. La técnica que convierte un uniforme en una declaración de identidad corporativa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
            >
              <Link href="/b2b/configurador?service=bordado" className="btn btn-primary btn-lg" id="bordado-hero-cta">
                Cotizar Bordado
                <ArrowRight size={18} />
              </Link>
              <a href="#aplicaciones" className="btn btn-ghost-white btn-lg">
                Ver aplicaciones
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              style={{ display: "flex", gap: "48px", marginTop: "72px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}
            >
              {[
                { v: "15k", l: "Puntadas/min por cabezal" },
                { v: "+400", l: "Colores de hilo Madeira" },
                { v: "0.1mm", l: "Precisión posicionamiento" },
                { v: "15", l: "Cabezales simultáneos" },
              ].map(({ v, l }) => (
                <div key={l}>
                  <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "2rem", color: "white", letterSpacing: "-0.03em" }}>{v}</p>
                  <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── APLICACIONES INTERACTIVAS ── */}
      <section id="aplicaciones" style={{ padding: "96px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <div style={{ marginBottom: "56px" }}>
            <div className="section-label"><div className="section-label-dot" />Aplicaciones</div>
            <h2 className="display-h2" style={{ marginTop: "12px", maxWidth: "560px" }}>
              El bordado que se adapta a tu industria.
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "48px", alignItems: "start" }} className="app-split-grid">
            {/* Left: selector */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {APPLICATIONS.map((app, i) => (
                <button
                  key={app.name}
                  onClick={() => setActiveApp(i)}
                  id={`bordado-app-${i}`}
                  style={{
                    display: "flex", gap: "16px", padding: "20px",
                    borderRadius: "12px", border: "2px solid",
                    borderColor: activeApp === i ? "var(--accent-primary)" : "var(--border-base)",
                    background: activeApp === i ? "rgba(0,86,210,0.04)" : "white",
                    cursor: "pointer", textAlign: "left",
                    transition: "all 200ms",
                  }}
                >
                  <div
                    style={{
                      width: "72px", height: "72px", borderRadius: "8px", overflow: "hidden",
                      flexShrink: 0, position: "relative",
                    }}
                  >
                    <img src={app.img} alt={app.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    {activeApp === i && (
                      <div style={{ position: "absolute", inset: 0, background: "rgba(0,86,210,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CheckCircle size={20} color="white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <span style={{ fontWeight: "700", fontSize: "0.95rem", color: "var(--text-main)" }}>{app.name}</span>
                      <span style={{
                        fontSize: "0.65rem", padding: "2px 8px",
                        background: activeApp === i ? "var(--accent-primary)" : "var(--bg-secondary)",
                        color: activeApp === i ? "white" : "var(--text-muted)",
                        borderRadius: "100px", fontWeight: "600",
                      }}>{app.badge}</span>
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.5" }}>{app.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right: detail */}
            <div style={{ position: "sticky", top: "100px" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeApp}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                >
                  <div style={{ borderRadius: "20px", overflow: "hidden", aspectRatio: "4/3", marginBottom: "24px" }}>
                    <img
                      src={APPLICATIONS[activeApp].img}
                      alt={APPLICATIONS[activeApp].name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div
                    style={{
                      background: "var(--bg-inverse)", borderRadius: "12px", padding: "24px",
                      display: "flex", gap: "12px", alignItems: "flex-start",
                    }}
                  >
                    <Zap size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <div>
                      <p style={{ fontWeight: "700", color: "white", fontSize: "0.95rem", marginBottom: "4px" }}>
                        {APPLICATIONS[activeApp].name}
                      </p>
                      <p style={{ fontFamily: "monospace", fontSize: "0.85rem", color: "rgba(255,255,255,0.55)" }}>
                        {APPLICATIONS[activeApp].detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── CALCULATOR ── */}
      <section style={{ padding: "96px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main" style={{ maxWidth: "720px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", marginBottom: "20px" }}>
              <div className="section-label-dot" />
              Calculadora Bordado
            </div>
            <h2 className="display-h3" style={{ marginBottom: "8px" }}>Estima tu inversión</h2>
            <p style={{ color: "var(--text-muted)" }}>El precio varía por volumen y complejidad del diseño.</p>
          </div>

          <div style={{ background: "white", borderRadius: "20px", padding: "40px", border: "1px solid var(--border-base)" }}>
            {[
              { id: "bordado-qty-slider", label: "Prendas", min: 12, max: 500, val: qty, setter: setQty, unit: "pzas" },
              { id: "bordado-puntadas-slider", label: "Complejidad (puntadas)", min: 5000, max: 100000, val: puntadas, setter: setPuntadas, unit: "pts" },
            ].map((ctrl) => (
              <div key={ctrl.id} style={{ marginBottom: "32px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <label htmlFor={ctrl.id} style={{ fontWeight: "600", fontSize: "0.95rem" }}>{ctrl.label}</label>
                  <span style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.5rem", color: "var(--accent-primary)" }}>
                    {ctrl.val.toLocaleString()} {ctrl.unit}
                  </span>
                </div>
                <input
                  type="range" id={ctrl.id}
                  min={ctrl.min} max={ctrl.max} value={ctrl.val}
                  onChange={(e) => ctrl.setter(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-primary)", height: "6px" }}
                />
              </div>
            ))}

            <div className="divider" style={{ margin: "32px 0" }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "32px" }}>
              <div style={{ textAlign: "center", padding: "20px", background: "var(--bg-secondary)", borderRadius: "10px" }}>
                <p className="label-caps" style={{ color: "var(--text-muted)", marginBottom: "6px" }}>Tier</p>
                <p style={{ fontWeight: "700", color: "var(--accent-primary)", fontSize: "0.9rem" }}>{tier.label}</p>
              </div>
              <div style={{ textAlign: "center", padding: "20px", background: "var(--bg-secondary)", borderRadius: "10px" }}>
                <p className="label-caps" style={{ color: "var(--text-muted)", marginBottom: "6px" }}>$/pieza</p>
                <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.8rem", letterSpacing: "-0.02em" }}>
                  ${pricePerUnit.toFixed(2)}
                </p>
              </div>
              <div style={{ textAlign: "center", padding: "20px", background: "var(--accent-primary)", borderRadius: "10px" }}>
                <p className="label-caps" style={{ color: "rgba(255,255,255,0.65)", marginBottom: "6px" }}>Total estim.</p>
                <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.8rem", letterSpacing: "-0.02em", color: "white" }}>
                  ${total.toLocaleString("es-MX", { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>

            <Link href="/b2b/configurador?service=bordado" className="btn btn-primary btn-lg" id="bordado-calc-cta" style={{ width: "100%", justifyContent: "center" }}>
              Cotizar {qty} prendas con bordado
              <ArrowRight size={18} />
            </Link>
            <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "12px" }}>
              * Precios estimativos. Cotización exacta + muestra en 24h.
            </p>
          </div>
        </div>
      </section>

      {/* ── TECH SPECS ── */}
      <section style={{ padding: "80px 0 96px", background: "var(--bg-inverse)" }}>
        <div className="container-main">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }} className="bordado-specs-grid">
            <div>
              <div className="section-label" style={{ border: "1px solid rgba(255,255,255,0.15)", marginBottom: "24px" }}>
                <div className="section-label-dot" />
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Ficha Técnica</span>
              </div>
              <h2 className="display-h3" style={{ color: "white", marginBottom: "8px" }}>
                Arte detrás del hilo.
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "40px" }}>
                Infraestructura de producción Brother industrial. El mismo equipamiento que usan las marcas globales de uniformes.
              </p>
              <Link href="/b2b/configurador?service=bordado" className="btn btn-primary" id="bordado-specs-cta">
                Solicitar muestra física gratuita
                <ArrowRight size={16} />
              </Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {TECH_SPECS.map((spec, i) => (
                <motion.div
                  key={spec.key}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    display: "flex", gap: "16px",
                    padding: "16px 0",
                    borderBottom: i < TECH_SPECS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <span style={{
                    fontSize: "0.75rem", fontWeight: "700", color: "var(--accent-primary)",
                    minWidth: "160px", flexShrink: 0, paddingTop: "2px",
                    fontFamily: "monospace", letterSpacing: "0.02em",
                  }}>
                    {spec.key}
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.65)", lineHeight: "1.5" }}>
                    {spec.val}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg-primary)", padding: "80px 0", textAlign: "center" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ marginBottom: "16px" }}>Una puntada define tu categoría.</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "32px" }}>Las marcas líderes no imprimen su logo. Lo bordan.</p>
          <Link href="/b2b/configurador?service=bordado" className="btn btn-primary btn-lg" id="bordado-bottom-cta">
            Configurar mi pedido de bordado
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .app-split-grid { grid-template-columns: 1fr !important; }
          .bordado-specs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
