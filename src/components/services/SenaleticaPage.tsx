"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, AlertTriangle, CheckCircle, Shield } from "lucide-react";

const SIGNAL_TYPES = [
  {
    id: "evacuacion",
    name: "Señalética de Evacuación",
    norm: "NOM-003-SEGOB · NOM-010",
    desc: "Rutas de escape, salidas de emergencia y puntos de reunión con vinil fotoluminiscente certificado. Visible 30+ minutos sin luz eléctrica.",
    materials: ["Vinil fotoluminiscente ISO 16069", "Acrílico 3mm retroiluminado", "Aluminio anodizado con vinilo"],
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&auto=format&fit=crop",
    icon: "🚨",
    critical: true,
  },
  {
    id: "direccional",
    name: "Señalética Direccional",
    norm: "ISO 7010 · NFPA 170",
    desc: "Flechas de dirección, índices de pisos y mapas de distribución. Sistema coherente que reduce la ansiedad de orientación en espacios complejos.",
    materials: ["Acrílico 6mm grabado láser", "PVC rígido con laminación UV", "Aluminio honeycomb interior"],
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&auto=format&fit=crop",
    icon: "🗺️",
    critical: false,
  },
  {
    id: "branding",
    name: "Señalética de Branding",
    norm: "Manual de Imagen Corporativa",
    desc: "Logotipos en volumen 3D, placas de recepción, nomenclatura de áreas y salas. Materialidad premium que refuerza la percepción de tu marca.",
    materials: ["Acrílico con corte CNC", "Letras de acero inox 3D", "Madera CNC con acabado premium"],
    img: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=700&auto=format&fit=crop",
    icon: "🏢",
    critical: false,
  },
  {
    id: "exterior",
    name: "Señalética Exterior",
    norm: "Reglamento Municipal · IMSS/IMPI",
    desc: "Tótems, plafones de fachada, directorios en planta baja. Resistencia a UV, lluvia y temperatura extrema. Garantía estructural 5 años.",
    materials: ["Lona microperforada", "Vinil de alta adhesión", "Acero galvanizado con pintura electrostática"],
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&auto=format&fit=crop",
    icon: "🌆",
    critical: false,
  },
];

const PROCESS_STEPS = [
  { n: "01", title: "Auditoría del espacio", desc: "Visitamos el inmueble o recibimos planos en DWG/PDF. Identificamos puntos críticos de señalización y rutas de evacuación obligatorias por NOM." },
  { n: "02", title: "Propuesta de sistema", desc: "Entregamos un layout interactivo con la ubicación propuesta de cada señal, materiales recomendados y estimado de costo desglosado." },
  { n: "03", title: "Diseño y validación", desc: "Arte final conforme a la normativa aplicable. Para señalética NOM enviamos el expediente para validación con Protección Civil si es requerido." },
  { n: "04", title: "Producción", desc: "Corte CNC, impresión UV, ensamble y acabados. Cada señal lleva código QR de trazabilidad con lote y fecha de producción." },
  { n: "05", title: "Instalación certificada", desc: "Técnicos con certificación STPS. Instalación con anclajes adecuados al sustrato (drywall, concreto, vidrio). Entregamos record fotográfico." },
  { n: "06", title: "Mantenimiento y renovación", desc: "Plan anual de revisión: verificamos luminiscencia, adhesión y legibilidad. Sustituimos señales deterioradas con descuento para clientes activos." },
];

const NOM_TABLE = [
  { norm: "NOM-003-SEGOB-2011", applies: "Señales fotoluminiscentes de seguridad", mandatory: true },
  { norm: "NOM-010-STPS-2014", applies: "Señalética de evacuación en centros de trabajo", mandatory: true },
  { norm: "NOM-006-STPS-2014", applies: "Manejo y almacenamiento de materiales peligrosos", mandatory: false },
  { norm: "ISO 7010:2019", applies: "Señales de seguridad — símbolos gráficos", mandatory: false },
  { norm: "NFPA 170", applies: "Símbolos de protección contra incendios", mandatory: false },
];

// Day/Night simulator
function DayNightSimulator() {
  const [isNight, setIsNight] = useState(false);

  return (
    <div style={{ background: "var(--bg-inverse)", padding: "80px 0" }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", border: "1px solid rgba(255,255,255,0.12)", marginBottom: "20px" }}>
            <div className="section-label-dot" style={{ background: isNight ? "#6366F1" : "#F59E0B" }} />
            <span style={{ color: "rgba(255,255,255,0.5)" }}>Simulador Fotoluminiscente</span>
          </div>
          <h2 className="display-h3" style={{ color: "white", marginBottom: "16px" }}>
            ¿Cómo se ve de noche?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "32px", maxWidth: "440px", margin: "0 auto 32px" }}>
            El vinil fotoluminiscente acumula luz y la emite en oscuridad por 30+ minutos con brillo visible. Toca el switch para verlo.
          </p>

          {/* Toggle */}
          <button
            onClick={() => setIsNight(!isNight)}
            id="day-night-toggle"
            aria-label={`Modo ${isNight ? "día" : "noche"}`}
            style={{
              display: "inline-flex", alignItems: "center", gap: "16px",
              padding: "12px 28px",
              background: isNight ? "rgba(99,102,241,0.15)" : "rgba(245,158,11,0.15)",
              border: `1px solid ${isNight ? "rgba(99,102,241,0.4)" : "rgba(245,158,11,0.4)"}`,
              borderRadius: "100px",
              cursor: "pointer",
              transition: "all 400ms",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>{isNight ? "🌙" : "☀️"}</span>
            <span style={{ fontWeight: "700", color: isNight ? "#818CF8" : "#FCD34D", fontSize: "0.9rem" }}>
              {isNight ? "Vista nocturna" : "Vista diurna"}
            </span>
            {/* Pill toggle */}
            <div style={{
              width: "48px", height: "26px",
              background: isNight ? "#4F46E5" : "rgba(255,255,255,0.2)",
              borderRadius: "100px", position: "relative",
              transition: "background 400ms",
            }}>
              <motion.div
                animate={{ x: isNight ? 22 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                style={{
                  position: "absolute", top: "3px",
                  width: "20px", height: "20px",
                  borderRadius: "50%",
                  background: "white",
                }}
              />
            </div>
          </button>
        </div>

        {/* Scene */}
        <div
          style={{
            maxWidth: "700px", margin: "0 auto",
            borderRadius: "20px", overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <motion.div
            animate={{
              background: isNight
                ? "linear-gradient(180deg, #050810 0%, #0A0F1A 100%)"
                : "linear-gradient(180deg, #E0E9F8 0%, #F5F7FF 100%)",
            }}
            transition={{ duration: 0.8 }}
            style={{ padding: "60px 40px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}
          >
            {/* Signal mock */}
            {[
              { text: "SALIDA ↗", type: "salida", glow: "#00FF88" },
              { text: "🔥 EXTINTOR →", type: "extintor", glow: "#FF4444" },
              { text: "⬇ ESCALERA EMERGENCIA", type: "escalera", glow: "#44AAFF" },
            ].map((sign) => (
              <motion.div
                key={sign.text}
                animate={{
                  boxShadow: isNight ? `0 0 20px ${sign.glow}60, 0 0 40px ${sign.glow}30` : "0 2px 8px rgba(0,0,0,0.1)",
                  background: isNight ? sign.glow : "white",
                  color: isNight ? "#001100" : "#111",
                }}
                transition={{ duration: 0.6 }}
                style={{
                  padding: "14px 32px",
                  borderRadius: "8px",
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: "700",
                  fontSize: "1rem",
                  letterSpacing: "0.05em",
                  width: "100%",
                  maxWidth: "380px",
                  textAlign: "center",
                  transition: "all 0.6s",
                }}
              >
                {sign.text}
              </motion.div>
            ))}

            <p
              style={{
                fontSize: "0.75rem",
                color: isNight ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
                marginTop: "8px",
                fontStyle: "italic",
                transition: "color 0.6s",
              }}
            >
              {isNight ? "Simulación nocturna — vinil fotoluminiscente activo" : "Vista bajo luz normal"}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function SenaleticaPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeType, setActiveType] = useState(0);

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&auto=format&fit=crop&q=80"
            alt="Señalética corporativa en edificio"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(30,27,75,0.94) 0%, rgba(10,15,26,0.7) 60%, rgba(10,15,26,0.4) 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}>
          <div className="container-main" style={{ paddingTop: "80px" }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Señalética Corporativa</span>
            </nav>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.3)", borderRadius: "100px", marginBottom: "24px" }}>
              <Shield size={14} color="#F87171" />
              <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#F87171", letterSpacing: "0.06em", textTransform: "uppercase" }}>NOM-003 · NOM-010 Certificado</span>
            </div>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="display-h1" style={{ color: "white", maxWidth: "680px", marginBottom: "16px" }}>
              Señalética
              <br />
              Corporativa.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ fontStyle: "italic", color: "#A5B4FC", fontSize: "1.3rem", fontWeight: "600", marginBottom: "20px" }}>
              "Seguridad con identidad. Orientación sin ansiedad."
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="body-lg" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "520px", marginBottom: "48px", lineHeight: "1.7" }}>
              Desde vinil fotoluminiscente certificado hasta logotipos en acero 3D. Un sistema de señalética que cumple las normas obligatorias y proyecta la identidad de tu institución.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/b2b/configurador?service=senaletica" className="btn btn-primary btn-lg" id="senaletica-hero-cta">
                Cotizar Sistema Integral
                <ArrowRight size={18} />
              </Link>
              <a href="#simulador" className="btn btn-ghost-white btn-lg">Ver simulador nocturno</a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
              style={{ display: "flex", gap: "48px", marginTop: "72px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}>
              {[
                { v: "NOM", l: "Normativas cumplidas" },
                { v: "30 min", l: "Brillo activo sin luz" },
                { v: "5 años", l: "Garantía estructural" },
                { v: "ISO 7010", l: "Estándar internacional" },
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

      {/* ── TIPOS DE SEÑALÉTICA ── */}
      <section style={{ padding: "96px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <div style={{ marginBottom: "48px" }}>
            <div className="section-label"><div className="section-label-dot" />Tipos de Señalética</div>
            <h2 className="display-h2" style={{ marginTop: "12px" }}>Un sistema para cada necesidad.</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "48px" }} className="signal-grid">
            {/* Selector */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {SIGNAL_TYPES.map((type, i) => (
                <button
                  key={type.id}
                  onClick={() => setActiveType(i)}
                  id={`signal-type-${type.id}`}
                  style={{
                    display: "flex", gap: "16px", padding: "20px",
                    borderRadius: "12px", border: "2px solid",
                    borderColor: activeType === i ? (type.critical ? "#DC2626" : "var(--accent-primary)") : "var(--border-base)",
                    background: activeType === i ? (type.critical ? "rgba(220,38,38,0.04)" : "rgba(0,86,210,0.04)") : "white",
                    cursor: "pointer", textAlign: "left", transition: "all 200ms",
                  }}
                >
                  <span style={{ fontSize: "1.8rem", flexShrink: 0 }}>{type.icon}</span>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <p style={{ fontWeight: "700", fontSize: "0.95rem" }}>{type.name}</p>
                      {type.critical && (
                        <span style={{ fontSize: "0.65rem", padding: "2px 8px", background: "rgba(220,38,38,0.1)", color: "#DC2626", borderRadius: "100px", fontWeight: "700" }}>
                          OBLIGATORIO
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "monospace" }}>{type.norm}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Detail */}
            <div style={{ position: "sticky", top: "100px" }}>
              <AnimatePresence mode="wait">
                <motion.div key={activeType} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div style={{ borderRadius: "20px", overflow: "hidden", aspectRatio: "16/9", marginBottom: "24px" }}>
                    <img src={SIGNAL_TYPES[activeType].img} alt={SIGNAL_TYPES[activeType].name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>

                  {SIGNAL_TYPES[activeType].critical && (
                    <div style={{ display: "flex", gap: "10px", padding: "14px 16px", background: "rgba(220,38,38,0.08)", borderRadius: "8px", borderLeft: "3px solid #DC2626", marginBottom: "16px" }}>
                      <AlertTriangle size={16} color="#DC2626" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        Esta señalética es <strong>legalmente obligatoria</strong> en inmuebles con +50 trabajadores o aforo público. La omisión puede resultar en multas STPS y cierre temporal.
                      </p>
                    </div>
                  )}

                  <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.2rem", marginBottom: "8px" }}>
                    {SIGNAL_TYPES[activeType].name}
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "20px", fontSize: "0.9rem" }}>
                    {SIGNAL_TYPES[activeType].desc}
                  </p>

                  <p style={{ fontWeight: "600", fontSize: "0.85rem", marginBottom: "10px" }}>Materiales disponibles:</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "24px" }}>
                    {SIGNAL_TYPES[activeType].materials.map((mat) => (
                      <div key={mat} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <CheckCircle size={14} color="var(--success)" />
                        <span style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>{mat}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/b2b/configurador?service=senaletica" className="btn btn-primary" id={`senaletica-${SIGNAL_TYPES[activeType].id}-cta`}>
                    Cotizar {SIGNAL_TYPES[activeType].name}
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── DAY/NIGHT SIMULATOR ── */}
      <div id="simulador"><DayNightSimulator /></div>

      {/* ── NORMATIVAS ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="norm-grid">
            <div>
              <div className="section-label"><div className="section-label-dot" />Marco Legal</div>
              <h2 className="display-h3" style={{ marginTop: "12px", marginBottom: "16px" }}>
                Cumplimiento normativo garantizado.
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "24px", fontSize: "0.95rem" }}>
                Producimos conforme a las normativas vigentes de STPS, Protección Civil y estándares ISO. Si requieres expediente técnico para auditoría, lo incluimos sin costo adicional.
              </p>
              <div style={{ padding: "16px", background: "rgba(0,86,210,0.08)", borderRadius: "8px", borderLeft: "3px solid var(--accent-primary)" }}>
                <p style={{ fontSize: "0.85rem", fontWeight: "700", marginBottom: "4px" }}>¿Tienes auditoría próxima?</p>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  Hacemos un diagnóstico express (presencial o por planos) y entregamos propuesta lista para cumplimiento en 48h.
                </p>
              </div>
            </div>

            <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid var(--border-base)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "var(--bg-inverse)" }}>
                    <th style={{ padding: "12px 20px", textAlign: "left", color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>Norma</th>
                    <th style={{ padding: "12px 20px", textAlign: "left", color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>Aplica para</th>
                    <th style={{ padding: "12px 20px", textAlign: "center", color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>Obligatoria</th>
                  </tr>
                </thead>
                <tbody>
                  {NOM_TABLE.map((row, i) => (
                    <tr key={row.norm} style={{ background: i % 2 === 0 ? "white" : "var(--bg-secondary)" }}>
                      <td style={{ padding: "12px 20px", fontFamily: "monospace", fontSize: "0.8rem", fontWeight: "600", color: "var(--accent-primary)" }}>{row.norm}</td>
                      <td style={{ padding: "12px 20px", fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.applies}</td>
                      <td style={{ padding: "12px 20px", textAlign: "center" }}>
                        {row.mandatory ? (
                          <CheckCircle size={16} color="var(--success)" />
                        ) : (
                          <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Opt.</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ marginBottom: "12px", textAlign: "center" }}>Cómo funciona un proyecto integral</h2>
          <p style={{ color: "var(--text-muted)", textAlign: "center", marginBottom: "48px", maxWidth: "440px", margin: "0 auto 48px" }}>
            Desde el diagnóstico hasta la instalación certificada. Un solo interlocutor para todo el proyecto.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="senaletica-process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ background: "var(--bg-secondary)", borderRadius: "12px", padding: "28px", border: "1px solid var(--border-base)", position: "relative", overflow: "hidden" }}
              >
                <span style={{ position: "absolute", top: "12px", right: "16px", fontFamily: "Space Grotesk", fontWeight: "800", fontSize: "2.8rem", color: "rgba(0,86,210,0.05)", lineHeight: 1 }} aria-hidden="true">{step.n}</span>
                <div style={{ background: "var(--accent-primary)", color: "white", width: "28px", height: "28px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.75rem", marginBottom: "16px" }}>{step.n}</div>
                <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.95rem", marginBottom: "10px" }}>{step.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.7" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "var(--bg-inverse)", padding: "80px 0", textAlign: "center" }}>
        <div className="container-main">
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "24px", flexWrap: "wrap" }}>
            {["NOM-003", "NOM-010", "ISO 7010"].map((norm) => (
              <span key={norm} style={{ padding: "6px 14px", background: "rgba(220,38,38,0.15)", color: "#F87171", borderRadius: "100px", fontSize: "0.75rem", fontWeight: "700" }}>
                ✓ {norm}
              </span>
            ))}
          </div>
          <h2 className="display-h3" style={{ color: "white", marginBottom: "16px" }}>
            Cumple norma. Proyecta identidad.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "32px" }}>Diagnóstico gratuito · Propuesta en 48h · Instalación certificada</p>
          <Link href="/b2b/configurador?service=senaletica" className="btn btn-primary btn-lg" id="senaletica-bottom-cta">
            Solicitar diagnóstico gratuito
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .signal-grid { grid-template-columns: 1fr !important; }
          .norm-grid { grid-template-columns: 1fr !important; }
          .senaletica-process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
