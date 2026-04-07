"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle, X } from "lucide-react";

const DTF_VS_SUBLIMACION = [
  {
    property: "Tipo de tela compatible",
    dtf: "Cualquier tela (100% algodón, poliéster, mezclas)",
    sub: "Solo telas de poliéster ≥85%",
    dtfWins: true,
  },
  {
    property: "Mínimo de piezas",
    dtf: "Sin mínimo · desde 1 pieza",
    sub: "Sin mínimo · desde 1 pieza",
    dtfWins: false,
    tie: true,
  },
  {
    property: "Calidad de color en oscuros",
    dtf: "Excelente — blanco de base incorporado",
    sub: "No funciona en telas oscuras",
    dtfWins: true,
  },
  {
    property: "Suavidad al tacto",
    dtf: "Película flexible sobre la tela",
    sub: "Integrado a la fibra, cero relieve",
    dtfWins: false,
  },
  {
    property: "Durabilidad estimada",
    dtf: "50–60 lavados",
    sub: "Permanente (tinta en la fibra)",
    dtfWins: false,
  },
  {
    property: "Ideal para",
    dtf: "Prendas oscuras, algodón, pequeñas cantidades",
    sub: "Playeras blancas/claras, polyéster deportivo",
    dtfWins: false,
    tie: true,
  },
  {
    property: "Costo en lotes pequeños (< 30 pzas)",
    dtf: "★★★★★",
    sub: "★★★★★",
    dtfWins: false,
    tie: true,
  },
];

const GALLERY_ITEMS = [
  {
    title: "Colección Festival",
    desc: "350 pzas DTF full-color para festival cultural. 4 diseños distintos, lote unificado.",
    img: "https://images.unsplash.com/photo-1529374814797-de52885a0249?w=700&auto=format&fit=crop",
    tag: "DTF",
  },
  {
    title: "Uniformes Deportivos CETYS",
    desc: "200 pzas sublimación all-over. Gradientes imposibles con serigrafía.",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=700&auto=format&fit=crop",
    tag: "Sublimación",
  },
  {
    title: "Merch Corporativo",
    desc: "Lote de 15 pzas con 8 variantes de diseño. Sin mínimo por variante.",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&auto=format&fit=crop",
    tag: "DTF",
  },
];

const PROCESS_STEPS = [
  { n: "01", title: "Recepción del arte", desc: "PNG sin fondo 300 DPI o vectorial. Paleta de colores sin restricción." },
  { n: "02", title: "RIP & separación", desc: "Software CADLINK DIG-IT! genera el archivo de impresión con separación de canales CMYK + White." },
  { n: "03", title: "Impresión en film PET", desc: "Cabezal Epson i3200-A1. Resolución 720×1440 DPI. Anchura 60cm." },
  { n: "04", title: "Polvo adhesivo termofusible", desc: "Se aplica polvo Hot Melt uniformemente sobre la tinta húmeda. Curado en horno 130°C / 90s." },
  { n: "05", title: "Transferencia a prenda", desc: "Prensa neumática 160°C, 12 segundos, 40 psi. El film se retira en frío para máxima adherencia." },
  { n: "06", title: "Control de calidad", desc: "Test de adhesión, verificación colorimétrica y lavado de prueba en cada lote de producción." },
];

export function ImpresionDigitalPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeSubservice, setActiveSubservice] = useState<"dtf" | "sublimacion">("dtf");
  const [qty, setQty] = useState(20);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const pricePerUnit = activeSubservice === "dtf"
    ? Math.max(35, 80 - qty * 0.6)
    : Math.max(28, 65 - qty * 0.5);
  const total = qty * pricePerUnit;

  const FAQS = [
    { q: "¿Cuál es la diferencia entre DTF y Sublimación?", a: "DTF transfiere una película de tinta desde un film PET y funciona en cualquier tela. Sublimación convierte la tinta en gas que penetra la fibra del poliéster — el resultado es permanente pero solo funciona en telas claras de alta mezcla polyéster. Para prendas oscuras o de algodón, DTF es siempre la respuesta correcta." },
    { q: "¿Se puede hacer gradiente o fotografía completa?", a: "Sí, ambas técnicas son full-color CMYK sin restricción de colores. Foto-realismo, gradientes, tipografías delicadas — todo sin costo adicional por número de colores." },
    { q: "¿Cuánto dura la impresión DTF después de lavar?", a: "Garantizamos 50 lavados a 30°C sin pérdida visible del diseño. La durabilidad incrementa lavando en frío y sin secadora. Para aplicaciones industriales donde el uniforme se lava en caliente frecuentemente, recomendamos serigrafía." },
    { q: "¿Tienen mínimo de pizas para DTF?", a: "No. Podemos imprimir desde 1 pieza. Es ideal para prototipos, regalos corporativos personalizados o colecciones limitadas donde cada pieza es distinta." },
  ];

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1920&auto=format&fit=crop&q=80"
            alt="Impresión digital de alta resolución en tela"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(6,78,59,0.93) 0%, rgba(10,15,26,0.7) 60%, rgba(10,15,26,0.4) 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}>
          <div className="container-main" style={{ paddingTop: "80px" }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Impresión Digital</span>
            </nav>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "100px", marginBottom: "24px" }}>
              <CheckCircle size={14} color="#10B981" />
              <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#10B981", letterSpacing: "0.06em", textTransform: "uppercase" }}>Sin Mínimo de Piezas</span>
            </div>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="display-h1" style={{ color: "white", maxWidth: "680px", marginBottom: "16px" }}>
              Impresión Digital.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ fontStyle: "italic", color: "#34D399", fontSize: "1.3rem", fontWeight: "600", marginBottom: "20px" }}>
              "Foto-realismo sobre tela. Sin límite de colores."
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="body-lg" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "520px", marginBottom: "48px", lineHeight: "1.7" }}>
              DTF y Sublimación. Dos tecnologías complementarias para reproducir cualquier diseño con fidelidad fotográfica, desde 1 pieza, en cualquier color de tela.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/b2b/configurador?service=impresion-digital" className="btn btn-primary btn-lg" id="dtf-hero-cta">
                Cotizar desde 1 pieza
                <ArrowRight size={18} />
              </Link>
              <a href="#comparador" className="btn btn-ghost-white btn-lg">DTF vs Sublimación</a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
              style={{ display: "flex", gap: "48px", marginTop: "72px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}>
              {[
                { v: "Sin mínimo", l: "Piezas por diseño" },
                { v: "∞", l: "Colores incluidos" },
                { v: "720×1440", l: "DPI de impresión" },
                { v: "1–2 días", l: "Tiempo de entrega" },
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

      {/* ── SUBSERVICE SWITCH ── */}
      <section style={{ background: "var(--bg-secondary)", padding: "80px 0" }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 className="display-h3" style={{ marginBottom: "24px" }}>¿DTF o Sublimación?</h2>
            <div
              style={{
                display: "inline-flex",
                background: "white",
                border: "1px solid var(--border-base)",
                borderRadius: "12px",
                padding: "4px",
                gap: "4px",
              }}
            >
              {(["dtf", "sublimacion"] as const).map((sub) => (
                <button
                  key={sub}
                  onClick={() => setActiveSubservice(sub)}
                  id={`switch-${sub}`}
                  style={{
                    padding: "10px 28px",
                    borderRadius: "8px",
                    border: "none",
                    background: activeSubservice === sub ? "var(--accent-primary)" : "transparent",
                    color: activeSubservice === sub ? "white" : "var(--text-muted)",
                    fontWeight: "700",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 200ms",
                  }}
                >
                  {sub === "dtf" ? "DTF — Transfer Film" : "Sublimación"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubservice}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start" }}
              className="subservice-grid"
            >
              <div>
                <h3 className="display-h3" style={{ marginBottom: "20px" }}>
                  {activeSubservice === "dtf" ? "DTF — Direct to Film" : "Sublimación térmica"}
                </h3>
                <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "28px" }}>
                  {activeSubservice === "dtf"
                    ? "La más versátil. Impresión CMYK+White en film PET que se transfiere a cualquier prenda con prensa neumática. Funciona en algodón, poliéster, denim, nylon, cuero y más."
                    : "La más permanente para poliéster. La tinta se sublima (gas) directamente en la fibra a 210°C. Sin relieve al tacto. Colores ultra-vibrantes que no se pueden reproducir con ninguna otra técnica en blanco."}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
                  {(activeSubservice === "dtf"
                    ? ["Compatible con CUALQUIER tela", "Full-color sin límite", "Funciona en telas oscuras", "Desde 1 pieza", "Entrega 1–2 días hábiles"]
                    : ["Tinta integrada a la fibra", "Permanente — no se despega", "Colores ultra-saturados", "Solo para polyéster claro", "All-over posible (prenda completa)"]
                  ).map((feat) => (
                    <div key={feat} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <CheckCircle size={16} color="var(--success)" />
                      <span style={{ fontSize: "0.9rem" }}>{feat}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/b2b/configurador?service=${activeSubservice === "dtf" ? "impresion-digital" : "sublimacion"}`}
                  className="btn btn-primary"
                  id={`${activeSubservice}-cta`}
                >
                  Cotizar {activeSubservice.toUpperCase()}
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div>
                {/* Calculator */}
                <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid var(--border-base)" }}>
                  <p style={{ fontWeight: "700", fontSize: "1rem", marginBottom: "24px" }}>
                    Estimador de costo — {activeSubservice === "dtf" ? "DTF" : "Sublimación"}
                  </p>
                  <div style={{ marginBottom: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label htmlFor="dtf-qty" style={{ fontWeight: "500", fontSize: "0.9rem" }}>Cantidad</label>
                      <span style={{ fontFamily: "Space Grotesk", fontWeight: "700", color: "var(--accent-primary)" }}>{qty} pzas</span>
                    </div>
                    <input type="range" id="dtf-qty" min="1" max="200" value={qty}
                      onChange={(e) => setQty(parseInt(e.target.value))}
                      style={{ width: "100%", accentColor: "var(--accent-primary)", height: "6px" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
                    <div style={{ padding: "16px", background: "var(--bg-secondary)", borderRadius: "8px", textAlign: "center" }}>
                      <p className="label-caps" style={{ color: "var(--text-muted)", marginBottom: "4px" }}>$/pieza</p>
                      <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.5rem" }}>${pricePerUnit.toFixed(2)}</p>
                    </div>
                    <div style={{ padding: "16px", background: "var(--accent-primary)", borderRadius: "8px", textAlign: "center" }}>
                      <p className="label-caps" style={{ color: "rgba(255,255,255,0.65)", marginBottom: "4px" }}>Total</p>
                      <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.5rem", color: "white" }}>
                        ${total.toLocaleString("es-MX", { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                  </div>
                  <Link href="/b2b/configurador?service=impresion-digital" className="btn btn-primary" id="dtf-calc-cta" style={{ width: "100%", justifyContent: "center" }}>
                    Cotizar exacto
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── COMPARADOR DTF vs SUB ── */}
      <section id="comparador" style={{ padding: "80px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ textAlign: "center", marginBottom: "40px" }}>
            Comparativa técnica DTF vs Sublimación
          </h2>
          <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid var(--border-base)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-inverse)" }}>
                  <th style={{ padding: "16px 24px", textAlign: "left", color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>Característica</th>
                  <th style={{ padding: "16px 24px", textAlign: "center", color: "var(--accent-primary)", fontSize: "0.85rem", fontWeight: "700" }}>DTF — Transfer Film</th>
                  <th style={{ padding: "16px 24px", textAlign: "center", color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>Sublimación</th>
                </tr>
              </thead>
              <tbody>
                {DTF_VS_SUBLIMACION.map((row, i) => (
                  <tr key={row.property} style={{ background: i % 2 === 0 ? "white" : "var(--bg-secondary)" }}>
                    <td style={{ padding: "14px 24px", fontWeight: "600", fontSize: "0.875rem" }}>{row.property}</td>
                    <td style={{ padding: "14px 24px", textAlign: "center", fontSize: "0.85rem" }}>
                      <span style={{ color: row.dtfWins ? "var(--success)" : "var(--text-main)", fontWeight: row.dtfWins ? "700" : "400" }}>
                        {row.dtf}
                      </span>
                    </td>
                    <td style={{ padding: "14px 24px", textAlign: "center", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      {row.sub}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ marginBottom: "40px" }}>Proyectos realizados</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="dtf-gallery-grid">
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-base)", background: "white" }}
              >
                <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                  <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <span style={{
                      fontSize: "0.65rem", fontWeight: "700", padding: "3px 8px",
                      background: item.tag === "DTF" ? "rgba(0,86,210,0.1)" : "rgba(16,185,129,0.1)",
                      color: item.tag === "DTF" ? "var(--accent-primary)" : "var(--success)",
                      borderRadius: "4px",
                    }}>{item.tag}</span>
                    <p style={{ fontWeight: "600", fontSize: "0.95rem" }}>{item.title}</p>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{ padding: "80px 0 96px", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ marginBottom: "40px", textAlign: "center" }}>Proceso DTF paso a paso</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="dtf-process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.n} style={{ background: "var(--bg-secondary)", borderRadius: "12px", padding: "24px", border: "1px solid var(--border-base)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                  <span style={{ background: "var(--accent-primary)", color: "white", width: "28px", height: "28px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.75rem", flexShrink: 0 }}>{step.n}</span>
                  <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.95rem" }}>{step.title}</h3>
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.7" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section style={{ padding: "80px 0 96px", background: "var(--bg-secondary)" }}>
        <div className="container-main" style={{ maxWidth: "720px" }}>
          <h2 className="display-h3" style={{ marginBottom: "40px", textAlign: "center" }}>Preguntas frecuentes</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderRadius: "12px", border: "1px solid", borderColor: faqOpen === i ? "var(--accent-primary)" : "var(--border-base)", background: "white", overflow: "hidden", transition: "all 250ms" }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} id={`dtf-faq-${i}`} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontWeight: "600", fontSize: "0.95rem", paddingRight: "16px" }}>{faq.q}</span>
                  <motion.div animate={{ rotate: faqOpen === i ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0 }}>
                    <X size={18} color="var(--text-muted)" style={{ display: "block" }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} style={{ overflow: "hidden" }}>
                      <p style={{ padding: "0 24px 20px", color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.7" }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg-inverse)", padding: "80px 0", textAlign: "center" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ color: "white", marginBottom: "16px" }}>Sin mínimo. Sin espera. Sin excusas.</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "32px" }}>Desde 1 pieza hasta 10,000. Tu diseño listo en 48h.</p>
          <Link href="/b2b/configurador?service=impresion-digital" className="btn btn-primary btn-lg" id="dtf-bottom-cta">
            Subir mi diseño ahora
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .subservice-grid { grid-template-columns: 1fr !important; }
          .dtf-gallery-grid { grid-template-columns: 1fr !important; }
          .dtf-process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
