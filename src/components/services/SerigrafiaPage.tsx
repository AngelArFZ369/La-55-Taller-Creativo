"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, AlertCircle, TrendingDown, CheckCircle, X } from "lucide-react";

// ── DATA
const PROCESO_STEPS = [
  { n: "01", title: "Diseño y separación de colores", desc: "Tu arte se separa en capas por canal de color. Cada capa = 1 malla fotosensibilizada con emulsión de precisión micrométrica." },
  { n: "02", title: "Grabado de malla (Exposición UV)", desc: "Malla tensionada a 25 N/cm² expuesta a luz UV 1000W durante 90–120 segundos. Resolución: hasta 80 líneas/cm." },
  { n: "03", title: "Mezcla y calibración de tintas", desc: "Tinta plastisol mezclada al código Pantone acordado. Viscosidad calibrada por temperatura ambiente (±2°C tolerancia)." },
  { n: "04", title: "Impresión automatizada", desc: "Carrusel de 8–16 platos, velocidad 720 impresiones/hora. Flash de curado entre colores para registro milimétrico." },
  { n: "05", title: "Curado en horno de túnel", desc: "160°C durante 90 segundos exactos. El plastisol forma enlaces poliméricos permanentes con la fibra. No se descama." },
  { n: "06", title: "Control de calidad 14 puntos", desc: "Inspección bajo luz UV, test de lavado acelerado (80+ ciclos equivalentes), medición colorimétrica Δ±2." },
];

const TECHNIQUE_COMPARE = [
  { property: "Colores simultáneos", serigrafia: "Hasta 8", dtf: "Ilimitados", bordado: "N/A" },
  { property: "Durabilidad (lavados)", serigrafia: "80+ garantizados", dtf: "50–60", bordado: "Permanente" },
  { property: "Costo en volumen 500+", serigrafia: "★★★★★", dtf: "★★★☆☆", bordado: "★★☆☆☆" },
  { property: "Detalle fino (< 2mm)", serigrafia: "★★★★☆", dtf: "★★★★★", bordado: "★★☆☆☆" },
  { property: "Mínimo de piezas", serigrafia: "24 pzas", dtf: "Sin mínimo", bordado: "12 pzas" },
  { property: "Tiempo de producción", serigrafia: "3–5 días", dtf: "1–2 días", bordado: "5–7 días" },
];

// Price tiers (used for calcualtor and Loss Aversion)
const PRICE_TIERS = [
  { min: 1, max: 23,    pricePerUnit: 65,  savings: 0,    color: "#EF4444", label: "Por debajo del mínimo" },
  { min: 24, max: 49,   pricePerUnit: 38,  savings: 0,    color: "#F59E0B", label: "Tier Básico" },
  { min: 50, max: 99,   pricePerUnit: 28,  savings: 10,   color: "#3B82F6", label: "Tier Empresa" },
  { min: 100, max: 249, pricePerUnit: 22,  savings: 16,   color: "#0056D2", label: "Tier Corporativo" },
  { min: 250, max: 499, pricePerUnit: 17,  savings: 21,   color: "#1D4ED8", label: "Tier Industrial" },
  { min: 500, max: 9999,pricePerUnit: 12,  savings: 26,   color: "#10B981", label: "Tier Volumen Máximo" },
];

function getCurrentTier(qty: number) {
  return PRICE_TIERS.find((t) => qty >= t.min && qty <= t.max) || PRICE_TIERS[1];
}
function getNextTier(qty: number) {
  const idx = PRICE_TIERS.findIndex((t) => qty >= t.min && qty <= t.max);
  return PRICE_TIERS[idx + 1] || null;
}

export function SerigrafiaPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [qty, setQty] = useState(50);
  const [colors, setColors] = useState(2);
  const [activeTab, setActiveTab] = useState<"proceso" | "compare">("proceso");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const tier = getCurrentTier(qty);
  const nextTier = getNextTier(qty);
  const totalCost = qty * tier.pricePerUnit;
  const lostSavings = nextTier ? (qty * tier.pricePerUnit) - (nextTier.min * nextTier.pricePerUnit) : 0;
  const extraUnitsForNextTier = nextTier ? nextTier.min - qty : 0;

  const FAQS = [
    {
      q: "¿Cuántos colores puedo usar en mi diseño?",
      a: "Hasta 8 colores en una sola corrida de carrusel. Si tu diseño requiere más, evaluamos impresión en múltiples pasadas. Cada color adicional suma aprox. $1.50/pza al costo base.",
    },
    {
      q: "¿La tinta se pica o descama después de lavar?",
      a: "No. El curado a 160°C en horno de túnel forma un enlace polimérico permanente con la fibra. Garantizamos 80+ lavados a 40°C sin degradación visible del 90% de la cobertura.",
    },
    {
      q: "¿Qué formatos de arte acepta el taller?",
      a: "Preferimos archivos vectoriales (.AI, .EPS, .PDF) con fuentes convertidas a curvas. También aceptamos .PNG sin fondo a 300 DPI mínimo. Para logos con degradados, el equipo de diseño evaluará la viabilidad técnica sin costo.",
    },
    {
      q: "¿Puedo combinar serigrafía con bordado en el mismo pedido?",
      a: "Sí. De hecho, es nuestra propuesta de mayor valor: pecho bordado + espalda en serigrafía para uniformes corporativos. El costo se optimiza porque ambas técnicas comparten el mismo proceso logístico.",
    },
  ];

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div
        ref={heroRef}
        style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}
      >
        <motion.div
          style={{ position: "absolute", inset: "-10%", y: heroY }}
        >
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&auto=format&fit=crop&q=80"
            alt="Prensa de serigrafía en operación"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, rgba(10,15,26,0.93) 0%, rgba(10,15,26,0.65) 60%, rgba(10,15,26,0.4) 100%)",
          }}
        />
        {/* Grid overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <motion.div
          style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}
        >
          <div className="container-main" style={{ paddingTop: "80px" }}>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Serigrafía Industrial</span>
            </nav>

            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ display: "inline-block", fontSize: "3.5rem", marginBottom: "20px" }}
            >
              🎨
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="display-h1"
              style={{ color: "white", maxWidth: "680px", marginBottom: "16px" }}
            >
              Serigrafía Industrial.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{
                fontStyle: "italic", color: "var(--accent-primary)",
                fontSize: "1.3rem", fontWeight: "600", marginBottom: "20px",
              }}
            >
              "Tinta que resiste décadas, no lavadas."
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="body-lg"
              style={{ color: "rgba(255,255,255,0.6)", maxWidth: "520px", marginBottom: "48px", lineHeight: "1.7" }}
            >
              Plastisol curado a 160°C. Enlace polimérico permanente con la fibra. 80+ lavados garantizados. La técnica más eficiente para corridas corporativas desde 24 piezas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
            >
              <Link href="/b2b/configurador?service=serigrafia" className="btn btn-primary btn-lg" id="serigrafia-hero-cta">
                Cotizar Serigrafía
                <ArrowRight size={18} />
              </Link>
              <a
                href="#calculadora"
                className="btn btn-ghost-white btn-lg"
                id="serigrafia-calc-cta"
              >
                Ver calculadora ROI
              </a>
            </motion.div>

            {/* KPIs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              style={{
                display: "flex", gap: "48px", marginTop: "72px",
                paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)",
                flexWrap: "wrap",
              }}
            >
              {[
                { v: "80+", l: "Lavados garantizados" },
                { v: "8", l: "Colores simultáneos" },
                { v: "720/h", l: "Prendas por hora" },
                { v: "Δ±2", l: "Tolerancia Pantone" },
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

      {/* ── LOSS AVERSION CALCULATOR ── */}
      <section id="calculadora" style={{ background: "var(--bg-inverse)", padding: "96px 0" }}>
        <div className="container-main">
          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <div className="section-label" style={{ justifyContent: "center", border: "1px solid rgba(255,255,255,0.12)", display: "inline-flex", marginBottom: "20px" }}>
                <div className="section-label-dot" style={{ background: "#F59E0B" }} />
                <span style={{ color: "rgba(255,255,255,0.5)" }}>Calculadora de Costo por Escala</span>
              </div>
              <h2 className="display-h2" style={{ color: "white", marginBottom: "12px" }}>
                ¿Cuánto estás dejando de ahorrar?
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1rem" }}>
                Ajusta el volumen y ve en tiempo real el impacto económico de cada decisión.
              </p>
            </div>

            {/* Slider Controls */}
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "40px",
                marginBottom: "24px",
              }}
            >
              {/* Qty Slider */}
              <div style={{ marginBottom: "32px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <label htmlFor="qty-slider" style={{ fontWeight: "600", color: "white", fontSize: "0.95rem" }}>
                    Cantidad de prendas
                  </label>
                  <span style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "2rem", color: tier.color }}>
                    {qty}
                  </span>
                </div>
                <input
                  type="range"
                  id="qty-slider"
                  min="24"
                  max="500"
                  value={qty}
                  onChange={(e) => setQty(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: tier.color, height: "6px" }}
                  aria-label="Cantidad de prendas"
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", marginTop: "6px" }}>
                  <span>24 mín</span><span>500</span>
                </div>
              </div>

              {/* Colors slider */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <label htmlFor="colors-slider" style={{ fontWeight: "600", color: "white", fontSize: "0.95rem" }}>
                    Número de colores
                  </label>
                  <span style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.8rem", color: "white" }}>
                    {colors}
                  </span>
                </div>
                <input
                  type="range"
                  id="colors-slider"
                  min="1"
                  max="8"
                  value={colors}
                  onChange={(e) => setColors(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#0056D2", height: "6px" }}
                  aria-label="Número de colores"
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", marginTop: "6px" }}>
                  <span>1 color</span><span>8 colores máx</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }} className="calc-results-grid">
              {/* Current tier */}
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${tier.color}40`,
                  borderRadius: "16px", padding: "28px",
                }}
              >
                <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>Tier actual</p>
                <p style={{ fontWeight: "700", color: "white", fontSize: "1rem", marginBottom: "16px" }}>{tier.label}</p>
                <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "4px" }}>Precio / pieza</p>
                <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "2.5rem", color: "white", letterSpacing: "-0.03em" }}>
                  ${(tier.pricePerUnit + (colors - 1) * 1.5).toFixed(2)}
                  <span style={{ fontSize: "0.9rem", fontWeight: "400", color: "rgba(255,255,255,0.4)" }}> MXN</span>
                </p>
                <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "4px" }}>Total estimado</p>
                  <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.5rem", color: tier.color }}>
                    ${(totalCost + qty * (colors - 1) * 1.5).toLocaleString("es-MX")}
                  </p>
                </div>
              </div>

              {/* Loss Aversion: next tier */}
              {nextTier ? (
                <div
                  style={{
                    background: "rgba(0,86,210,0.08)",
                    border: "1px solid rgba(0,86,210,0.3)",
                    borderRadius: "16px", padding: "28px",
                  }}
                >
                  <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>
                    Si agregas {extraUnitsForNextTier} pzas más
                  </p>
                  <p style={{ fontWeight: "700", color: "#60A5FA", fontSize: "1rem", marginBottom: "16px" }}>{nextTier.label}</p>
                  <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "4px" }}>Precio / pieza bajaría a</p>
                  <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "2.5rem", color: "#10B981", letterSpacing: "-0.03em" }}>
                    ${nextTier.pricePerUnit.toFixed(2)}
                    <span style={{ fontSize: "0.9rem", fontWeight: "400", color: "rgba(255,255,255,0.4)" }}> MXN</span>
                  </p>

                  <div
                    style={{
                      marginTop: "16px", padding: "12px",
                      background: "rgba(245,158,11,0.1)",
                      borderRadius: "8px",
                      border: "1px solid rgba(245,158,11,0.2)",
                    }}
                  >
                    <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                      <AlertCircle size={14} color="#F59E0B" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <p style={{ fontSize: "0.8rem", color: "#F59E0B" }}>
                        Ahorro potencial: <strong>${Math.abs(lostSavings).toLocaleString("es-MX")} MXN</strong> que estás dejando sobre la mesa.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    background: "rgba(16,185,129,0.08)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    borderRadius: "16px", padding: "28px",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
                  }}
                >
                  <CheckCircle size={40} color="#10B981" style={{ marginBottom: "16px" }} />
                  <p style={{ color: "#10B981", fontWeight: "700", fontSize: "1rem" }}>¡Máximo tier de precio!</p>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", marginTop: "8px" }}>
                    Estás en el precio óptimo de volumen. Ahorro de ${tier.savings}/pza vs precio base.
                  </p>
                </div>
              )}
            </div>

            {/* Progress bar toward next tier */}
            {nextTier && (
              <div style={{ margin: "24px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                    {tier.min} pzas (tier actual)
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                    {nextTier.min} pzas (siguiente tier)
                  </span>
                </div>
                <div style={{ height: "8px", background: "rgba(255,255,255,0.08)", borderRadius: "100px", overflow: "hidden" }}>
                  <motion.div
                    animate={{ width: `${Math.min(100, ((qty - tier.min) / (nextTier.min - tier.min)) * 100)}%` }}
                    transition={{ duration: 0.4 }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #0056D2, #10B981)", borderRadius: "100px" }}
                  />
                </div>
              </div>
            )}

            <Link
              href="/b2b/configurador?service=serigrafia"
              className="btn btn-primary btn-lg"
              id="serigrafia-calculator-cta"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Cotizar exactamente {qty} prendas
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROCESO + COMPARE ── */}
      <section style={{ padding: "96px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <div style={{ display: "flex", gap: "0", marginBottom: "48px", borderBottom: "2px solid var(--border-base)" }}>
            {(["proceso", "compare"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                id={`serigrafia-tab-${tab}`}
                style={{
                  padding: "14px 28px",
                  border: "none",
                  borderBottom: activeTab === tab ? "2px solid var(--accent-primary)" : "2px solid transparent",
                  marginBottom: "-2px",
                  background: "none", cursor: "pointer",
                  fontWeight: activeTab === tab ? "700" : "400",
                  color: activeTab === tab ? "var(--accent-primary)" : "var(--text-muted)",
                  fontSize: "0.95rem", transition: "all 200ms",
                }}
              >
                {tab === "proceso" ? "Proceso Industrial" : "Comparación de Técnicas"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "proceso" ? (
              <motion.div
                key="proceso"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                  }}
                  className="proceso-grid"
                >
                  {PROCESO_STEPS.map((step, i) => (
                    <motion.div
                      key={step.n}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      style={{
                        background: "white",
                        borderRadius: "12px",
                        padding: "28px",
                        border: "1px solid var(--border-base)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute", top: "16px", right: "20px",
                          fontFamily: "Space Grotesk", fontWeight: "800",
                          fontSize: "3rem", color: "rgba(0,86,210,0.06)",
                          lineHeight: 1,
                        }}
                        aria-hidden="true"
                      >
                        {step.n}
                      </span>
                      <p
                        style={{
                          background: "var(--accent-primary)", color: "white",
                          width: "28px", height: "28px", borderRadius: "6px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontFamily: "Space Grotesk", fontWeight: "700",
                          fontSize: "0.75rem", marginBottom: "16px",
                        }}
                      >
                        {step.n}
                      </p>
                      <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1rem", marginBottom: "10px" }}>
                        {step.title}
                      </h3>
                      <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.7" }}>
                        {step.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="compare"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid var(--border-base)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--bg-inverse)" }}>
                        <th style={{ padding: "16px 24px", textAlign: "left", color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", fontWeight: "600" }}>Propiedad</th>
                        <th style={{ padding: "16px 24px", textAlign: "center", color: "var(--accent-primary)", fontSize: "0.85rem", fontWeight: "700" }}>⭐ Serigrafía</th>
                        <th style={{ padding: "16px 24px", textAlign: "center", color: "rgba(255,255,255,0.7)", fontSize: "0.8rem", fontWeight: "600" }}>Impresión Digital</th>
                        <th style={{ padding: "16px 24px", textAlign: "center", color: "rgba(255,255,255,0.7)", fontSize: "0.8rem", fontWeight: "600" }}>Bordado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TECHNIQUE_COMPARE.map((row, i) => (
                        <tr
                          key={row.property}
                          style={{ background: i % 2 === 0 ? "white" : "var(--bg-secondary)" }}
                        >
                          <td style={{ padding: "14px 24px", fontWeight: "600", fontSize: "0.9rem" }}>{row.property}</td>
                          <td style={{ padding: "14px 24px", textAlign: "center", fontWeight: "700", color: "var(--accent-primary)", fontSize: "0.875rem" }}>{row.serigrafia}</td>
                          <td style={{ padding: "14px 24px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem" }}>{row.dtf}</td>
                          <td style={{ padding: "14px 24px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem" }}>{row.bordado}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section style={{ padding: "80px 0 96px", background: "var(--bg-primary)" }}>
        <div className="container-main" style={{ maxWidth: "720px" }}>
          <h2 className="display-h3" style={{ marginBottom: "48px", textAlign: "center" }}>
            Preguntas técnicas frecuentes
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{
                  borderRadius: "12px",
                  border: "1px solid",
                  borderColor: faqOpen === i ? "var(--accent-primary)" : "var(--border-base)",
                  background: faqOpen === i ? "rgba(0,86,210,0.03)" : "white",
                  overflow: "hidden",
                  transition: "all 250ms",
                }}
              >
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  id={`serigrafia-faq-${i}`}
                  aria-expanded={faqOpen === i}
                  style={{
                    width: "100%", display: "flex", alignItems: "center",
                    justifyContent: "space-between", padding: "20px 24px",
                    background: "none", border: "none", cursor: "pointer", textAlign: "left",
                  }}
                >
                  <span style={{ fontWeight: "600", fontSize: "0.95rem", paddingRight: "16px" }}>{faq.q}</span>
                  <motion.div
                    animate={{ rotate: faqOpen === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ flexShrink: 0 }}
                  >
                    <X size={18} color="var(--text-muted)" style={{ display: "block" }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: "hidden" }}
                    >
                      <p style={{ padding: "0 24px 20px", color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.7" }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ background: "var(--bg-inverse)", padding: "80px 0", textAlign: "center" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ color: "white", marginBottom: "16px" }}>
            ¿Todo claro? Configura tu corrida ahora.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "32px" }}>
            Mínimo 24 piezas · Respuesta en 24h · Muestra sin costo
          </p>
          <Link href="/b2b/configurador?service=serigrafia" className="btn btn-primary btn-lg" id="serigrafia-bottom-cta">
            Iniciar Configurador B2B
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .proceso-grid { grid-template-columns: 1fr !important; }
          .calc-results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
