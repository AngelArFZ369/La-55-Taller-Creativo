"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle } from "lucide-react";
import { QuoteForm } from "./QuoteForm";

const DESIGN_SERVICES = [
  {
    id: "identidad",
    icon: "⬡",
    name: "Identidad Visual Corporativa",
    desc: "Logotipo, paleta de colores, tipografía y manual de uso. El sistema visual que distingue tu marca en cada punto de contacto.",
    includes: ["Logotipo en 5 variantes", "Paleta Pantone + CMYK + HEX", "Tipografía seleccionada con licencia", "Manual de identidad completo", "Archivos AI, EPS, PDF, PNG"],
    from: "desde $4,500 MXN",
    timeline: "7–10 días hábiles",
  },
  {
    id: "uniforme",
    icon: "👕",
    name: "Diseño para Uniformes & Textiles",
    desc: "Diseño técnico optimizado para bordado, serigrafía y DTF. Saber el proceso antes de diseñar elimina el 90% de las revisiones.",
    includes: ["Arte preparado para tu técnica de impresión", "Separación de colores incluida", "Mockup fotorrealista en prenda", "Archivo listo para producción", "2 rondas de revisión sin costo"],
    from: "desde $1,200 MXN",
    timeline: "3–5 días hábiles",
    popular: true,
  },
  {
    id: "editorial",
    icon: "📋",
    name: "Diseño Editorial & Print",
    desc: "Catálogos, brochures, cartas de menú, presentaciones corporativas. Diseño de comunicación que se lleva en la mano y se recuerda.",
    includes: ["Diagramación InDesign profesional", "Arte para impresión offset y digital", "Correcta gestión de color para CMYK", "PDF preprensa incluido", "Envío a imprenta coordinado"],
    from: "desde $2,800 MXN",
    timeline: "5–7 días hábiles",
  },
  {
    id: "social",
    icon: "📱",
    name: "Diseño para Redes Sociales",
    desc: "Sistema de plantillas para Instagram, LinkedIn y Facebook. Coherencia visual en cada post sin contratar un diseñador mensual.",
    includes: ["20 plantillas Canva/Figma editables", "Stories + Posts + Highlights covers", "Kit de marca aplicado a social", "Guía de uso en 2 páginas", "Entrega en 1 semana"],
    from: "desde $2,200 MXN",
    timeline: "5–7 días hábiles",
  },
];

const PROCESS = [
  { n: "01", title: "Briefing estratégico", desc: "Formulario de proyecto + reunión de 30 min. Entendemos tu industria, competencia, audiencia y objetivos antes de abrir Illustrator." },
  { n: "02", title: "Conceptualización", desc: "2–3 direcciones creativas distintas. No solo estilos visuales — narrativas de marca con justificación estratégica por escrito." },
  { n: "03", title: "Desarrollo del concepto elegido", desc: "Refinamiento completo del concepto seleccionado. Tipografía, color, iconografía y aplicaciones secundarias." },
  { n: "04", title: "Revisión + ajustes", desc: "2 rondas de revisión incluidas en el precio base. Comunicación por WhatsApp con entrega de avances en PDF comentable." },
  { n: "05", title: "Entrega de archivos maestros", desc: "Pack completo: AI editables, EPS vectoriales, PNG en múltiples tamaños, PDF preprensa. Tuyo para siempre, sin derechos recurrentes." },
];

const PORTFOLIO = [
  { title: "Identidad — Distribuidora Baja Sur", category: "Branding", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&auto=format&fit=crop" },
  { title: "Arte textil — Colección Verano", category: "Diseño Textil", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop" },
  { title: "Catálogo — Línea Industrial", category: "Editorial", img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&auto=format&fit=crop" },
  { title: "Brand Kit — CETYS Deportes", category: "Identidad + Textil", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&auto=format&fit=crop" },
  { title: "Señalética + Branding — Tec Campus", category: "Sistema Visual", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop" },
  { title: "Social Kit — SDSU Extension", category: "Redes Sociales", img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&auto=format&fit=crop" },
];

export function DisenoPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeService, setActiveService] = useState(0);

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1920&auto=format&fit=crop&q=80"
            alt="Diseño gráfico e identidad visual"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(17,4,56,0.96) 0%, rgba(10,0,40,0.75) 55%, rgba(5,0,20,0.45) 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Purple accent glow */}
        <div aria-hidden="true" style={{ position: "absolute", bottom: "-100px", right: "-100px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}>
          <div className="container-main" style={{ paddingTop: "80px" }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Diseño Gráfico</span>
            </nav>

            {/* Category pill */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.35)", borderRadius: "100px", marginBottom: "24px" }}>
              <span style={{ fontSize: "14px" }}>✦</span>
              <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#C4B5FD", letterSpacing: "0.06em", textTransform: "uppercase" }}>Diseño Estratégico · No solo estético</span>
            </div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              {/* Title with extra text as the user requested */}
              <h1 className="display-h1" style={{ color: "white", maxWidth: "780px", marginBottom: "8px", lineHeight: "1.05" }}>
                Diseño Gráfico
              </h1>
              <p style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "clamp(1.1rem, 3vw, 1.6rem)",
                fontWeight: "300",
                color: "#C4B5FD",
                marginBottom: "20px",
                letterSpacing: "-0.01em",
              }}>
                & Dirección de Arte — Identidad Visual que trabaja mientras duermes.
              </p>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="body-lg" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "540px", marginBottom: "48px", lineHeight: "1.7" }}>
              Diseño que entiende producción. Cada arte que creamos está pensado para el proceso de impresión, no solo para la pantalla. La diferencia entre un diseñador y un diseñador que conoce tu taller.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#cotizar" className="btn btn-primary btn-lg" id="diseno-hero-cta" style={{ background: "#7C3AED" }}>
                Solicitar propuesta de diseño
                <ArrowRight size={18} />
              </a>
              <a href="#servicios-diseno" className="btn btn-ghost-white btn-lg">Ver qué diseñamos</a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
              style={{ display: "flex", gap: "48px", marginTop: "72px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}>
              {[
                { v: "200+", l: "Proyectos de diseño entregados" },
                { v: "72h", l: "Primer concepto entregado" },
                { v: "Pantone", l: "Salida garantizada para impresión" },
                { v: "Tuyo", l: "100% — Sin royalties ni licencias" },
              ].map(({ v, l }) => (
                <div key={l}>
                  <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.8rem", color: "white", letterSpacing: "-0.03em" }}>{v}</p>
                  <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", marginTop: "4px", maxWidth: "140px" }}>{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── PROPOSICION ÚNICA ── */}
      <section style={{ background: "var(--bg-secondary)", padding: "72px 0" }}>
        <div className="container-main">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px" }} className="usp-grid">
            {[
              {
                icon: "🎯",
                title: "Diseño para producción",
                desc: "Conocemos bordado, serigrafía, DTF y offset. Diseñamos en el mundo real, no solo en Behance.",
              },
              {
                icon: "⚡",
                title: "Briefing → concepto en 72h",
                desc: "Sin semanas de espera. El primer concepto creativo llega en 3 días hábiles para tu feedback.",
              },
              {
                icon: "📦",
                title: "Archivos listos para imprimir",
                desc: "Entregamos AI editables + archivos de producción para cada técnica. Sin versiones 'solo para web'.",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid var(--border-base)" }}>
                <span style={{ fontSize: "2rem", display: "block", marginBottom: "16px" }}>{icon}</span>
                <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.05rem", marginBottom: "10px" }}>{title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.7" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICIOS DE DISEÑO ── */}
      <section id="servicios-diseno" style={{ padding: "96px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <div style={{ marginBottom: "48px" }}>
            <div className="section-label"><div className="section-label-dot" />Lo que diseñamos</div>
            <h2 className="display-h2" style={{ marginTop: "12px" }}>Cuatro disciplinas. Una sola voz.</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "32px" }} className="diseno-split">
            {/* Selector */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {DESIGN_SERVICES.map((svc, i) => (
                <button
                  key={svc.id}
                  onClick={() => setActiveService(i)}
                  id={`diseno-tab-${svc.id}`}
                  style={{
                    display: "flex", gap: "16px", padding: "20px 24px",
                    borderRadius: "12px", border: "2px solid",
                    borderColor: activeService === i ? "#7C3AED" : "var(--border-base)",
                    background: activeService === i ? "rgba(124,58,237,0.04)" : "white",
                    cursor: "pointer", textAlign: "left", transition: "all 200ms",
                    position: "relative",
                  }}
                >
                  {svc.popular && (
                    <span style={{ position: "absolute", top: "-10px", right: "16px", fontSize: "0.65rem", fontWeight: "700", background: "#7C3AED", color: "white", padding: "2px 10px", borderRadius: "100px" }}>
                      MÁS SOLICITADO
                    </span>
                  )}
                  <span style={{ fontSize: "1.4rem", flexShrink: 0, lineHeight: 1.3 }}>{svc.icon}</span>
                  <div>
                    <p style={{ fontWeight: "700", fontSize: "0.95rem", marginBottom: "4px", color: "var(--text-main)" }}>{svc.name}</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: "1.4" }}>{svc.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Detail */}
            <div style={{ position: "sticky", top: "100px" }}>
              <AnimatePresence mode="wait">
                <motion.div key={activeService} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                  <div style={{ background: "var(--bg-inverse)", borderRadius: "20px", padding: "40px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
                      <div>
                        <span style={{ fontSize: "2.5rem" }}>{DESIGN_SERVICES[activeService].icon}</span>
                        <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.3rem", color: "white", marginTop: "8px" }}>
                          {DESIGN_SERVICES[activeService].name}
                        </h3>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ color: "#C4B5FD", fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.1rem" }}>
                          {DESIGN_SERVICES[activeService].from}
                        </p>
                        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>
                          ⏱ {DESIGN_SERVICES[activeService].timeline}
                        </p>
                      </div>
                    </div>

                    <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: "1.7", marginBottom: "24px", fontSize: "0.9rem" }}>
                      {DESIGN_SERVICES[activeService].desc}
                    </p>

                    <p style={{ fontSize: "0.75rem", fontWeight: "700", color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px" }}>
                      Incluye:
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "32px" }}>
                      {DESIGN_SERVICES[activeService].includes.map((item) => (
                        <div key={item} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                          <CheckCircle size={14} color="#10B981" />
                          <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)" }}>{item}</span>
                        </div>
                      ))}
                    </div>

                    <a href="#cotizar" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "14px", background: "#7C3AED", color: "white", borderRadius: "10px", textDecoration: "none", fontWeight: "700", fontSize: "0.9rem", transition: "background 200ms" }}
                      id={`diseno-cta-${DESIGN_SERVICES[activeService].id}`}>
                      Cotizar {DESIGN_SERVICES[activeService].name}
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px", flexWrap: "wrap", gap: "16px" }}>
            <h2 className="display-h3">Proyectos realizados</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Muestra parcial — solicita portafolio completo</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }} className="portfolio-grid">
            {PORTFOLIO.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                style={{ borderRadius: "12px", overflow: "hidden", background: "white", border: "1px solid var(--border-base)" }}>
                <div style={{ aspectRatio: "4/3", overflow: "hidden", position: "relative" }}>
                  <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 6s ease" }} />
                  <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                    <span style={{ background: "rgba(124,58,237,0.85)", backdropFilter: "blur(8px)", color: "white", fontSize: "0.65rem", fontWeight: "700", padding: "4px 10px", borderRadius: "100px" }}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <div style={{ padding: "16px 20px" }}>
                  <p style={{ fontWeight: "600", fontSize: "0.9rem" }}>{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ textAlign: "center", marginBottom: "48px" }}>Cómo trabajamos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0" }} className="process-linear-grid">
            {PROCESS.map((step, i) => (
              <motion.div key={step.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ padding: "32px 24px", borderRight: i < PROCESS.length - 1 ? "1px solid var(--border-base)" : "none", textAlign: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(124,58,237,0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "#7C3AED", fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.85rem" }}>
                  {step.n}
                </div>
                <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.9rem", marginBottom: "10px" }}>{step.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: "1.6" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM ── */}
      <section id="cotizar" style={{ background: "var(--bg-secondary)", padding: "96px 0" }}>
        <div className="container-main" style={{ maxWidth: "780px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", marginBottom: "20px" }}>
              <div className="section-label-dot" style={{ background: "#7C3AED" }} />
              Solicitar Propuesta
            </div>
            <h2 className="display-h3" style={{ marginBottom: "12px" }}>
              Cuéntanos tu proyecto
            </h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "440px", margin: "0 auto" }}>
              Un briefing claro = un resultado que no necesita revisiones. Completa el formulario y te enviamos una propuesta creativa en 24h.
            </p>
          </div>
          <QuoteForm
            service="Diseño Gráfico"
            serviceSlug="diseno"
            accentColor="#7C3AED"
            darkMode={false}
            fields={{
              showQty: false,
              showFileUpload: true,
              qtyLabel: "Presupuesto aproximado",
            }}
          />
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 1024px) {
          .process-linear-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .diseno-split { grid-template-columns: 1fr !important; }
          .usp-grid { grid-template-columns: 1fr !important; }
          .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .process-linear-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
