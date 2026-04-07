"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, TrendingUp, Clock, Award, Zap } from "lucide-react";
import FlowingMenu from "@/components/ui/FlowingMenu";


const SERVICES_DATA = [
  {
    id: "bordado",
    slug: "bordado",
    name: "Bordado Computarizado",
    tagline: "Relieve que comunica autoridad",
    priceFrom: "desde $25/pza",
    minQty: 12,
    icon: "🧵",
    tag: "PREMIUM · MÁS SOLICITADO",
    tagColor: "#0056D2",
    image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=900&auto=format&fit=crop&q=80",
    accent: "#0A0F1A",
    techSpec: "Hasta 500,000 puntadas · 15 cabezales · 15k puntadas/min",
    stat: { value: "94%", label: "retención de clientes B2B" },
    features: ["Relieve 3D", "Full color", "Máxima durabilidad", "Digitización incluida"],
    wide: true,
  },
  {
    id: "serigrafia",
    slug: "serigrafia",
    name: "Serigrafía de Alto Volumen",
    tagline: "Tinta que resiste décadas",
    priceFrom: "desde $12/pza",
    minQty: 24,
    icon: "🎨",
    tag: "ALTO VOLUMEN",
    tagColor: "#1B2A5E",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&auto=format&fit=crop&q=80",
    accent: "#1B2A5E",
    techSpec: "Mallas 110–355 hi/cm² · Plastisol + Base agua",
    stat: { value: "80+", label: "lavadas garantizadas" },
    features: ["8 colores simultáneos", "Alta opacidad", "Acabado de Alta Densidad"],
    wide: false,
  },
  {
    id: "impresion-digital",
    slug: "impresion-digital",
    name: "Impresión Digital",
    tagline: "Fotografía sobre tela",
    priceFrom: "desde $45/pza",
    minQty: 1,
    icon: "🖨️",
    tag: "SIN MÍNIMO",
    tagColor: "#10B981",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&auto=format&fit=crop&q=80",
    accent: "#064E3B",
    techSpec: "DTF 60cm ancho · Sublimación 210°C",
    stat: { value: "∞", label: "colores sin costo adicional" },
    features: ["Sin mínimo", "Foto-realismo", "DTF + Sublimación"],
    wide: false,
  },
  {
    id: "senaletica",
    slug: "senaletica",
    name: "Señalética Corporativa",
    tagline: "Orientación con identidad",
    priceFrom: "desde $80/pza",
    minQty: 1,
    icon: "🔴",
    tag: "NOM CERTIFICADO",
    tagColor: "#DC2626",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=80",
    accent: "#1E1B4B",
    techSpec: "Vinil fotoluminiscente · Acrílico · Aluminio · CNC",
    stat: { value: "NOM", label: "normativas de evacuación cumplidas" },
    features: ["Fotoluminiscente", "Exterior/Interior", "Branding 3D", "Cumple NOM-010"],
    wide: false,
  },
  {
    id: "diseno",
    slug: "diseno",
    name: "Diseño Gráfico",
    tagline: "& Dirección de Arte · Identidad que vende",
    priceFrom: "desde $1,200",
    minQty: 1,
    icon: "✦",
    tag: "ESTRATÉGICO",
    tagColor: "#7C3AED",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&auto=format&fit=crop&q=80",
    accent: "#2D1B69",
    techSpec: "Identidad · Textil · Editorial · Social Media",
    stat: { value: "72h", label: "primer concepto entregado" },
    features: ["Marca completa", "Arte para impresión", "Archivos maestros", "Sin royalties"],
    wide: false,
  },
  {
    id: "desarrollo-web",
    slug: "desarrollo-web",
    name: "Desarrollo Web",
    tagline: "& Ecosistemas Digitales · Next.js de producción",
    priceFrom: "desde $12,500",
    minQty: 1,
    icon: "⚡",
    tag: "LIGHTHOUSE 95+",
    tagColor: "#0EA5E9",
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=900&auto=format&fit=crop&q=80",
    accent: "#051929",
    techSpec: "Next.js 14 · TypeScript · Vercel · LCP < 2s",
    stat: { value: "< 2s", label: "LCP garantizado" },
    features: ["100% personalizado", "SEO técnico avanzado", "CMS incluido", "Sin WordPress"],
    wide: true,
  },
];

const REAL_TIME_STATS = [
  { label: "Cotizaciones hoy", value: "23", trend: "+4 vs ayer" },
  { label: "Corridas activas", value: "7", trend: "En producción" },
  { label: "Prendas este mes", value: "12,450", trend: "+18% MoM" },
];


export function ServicesHub() {
  const [activeProof, setActiveProof] = useState(0);


  const socialProofMessages = [
    "CETYS Universidad cotizó 200 polos con bordado hace 2 horas",
    "Taylor Farms completó su pedido de 500 delantales en serigrafía",
    "Gobierno de BC aprobó un sistema de señalética para 3 edificios",
    "UABC solicitó muestra de impresión DTF para uniformes 2025",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProof((p) => (p + 1) % socialProofMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ paddingTop: "80px", background: "var(--bg-inverse)" }}>

      {/* ── PAGE HEADER ── */}
      <section
        className="radar-background"
        style={{
          background: "var(--bg-inverse)",
          padding: "96px 0 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid texture */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute", inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glow accent */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute", top: "50%", left: "10%",
            width: "500px", height: "400px",
            background: "radial-gradient(ellipse, rgba(0,86,210,0.12) 0%, transparent 70%)",
            transform: "translateY(-50%)",
            pointerEvents: "none",
          }}
        />

        <div className="container-main" style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "48px",
              alignItems: "flex-end",
            }}
            className="hub-header-grid"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <div
                className="section-label"
                style={{ border: "1px solid rgba(255,255,255,0.15)", marginBottom: "24px" }}
              >
                <div className="section-label-dot" />
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Capacidad Operativa</span>
              </div>
              <h1 className="display-h1" style={{ color: "white", maxWidth: "700px" }}>
                Dominio creativo en{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #0056D2, #60A5FA)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  cada disciplina.
                </span>
              </h1>
              <p className="body-lg" style={{ color: "rgba(255,255,255,0.55)", marginTop: "20px", maxWidth: "520px" }}>
                Seis disciplinas bajo un mismo taller. Textil, señalética, diseño y web. Elige lo que tu proyecto necesita o combínalas sin intermediarios ni cargos extra de coordinación.
              </p>
            </motion.div>

            {/* Real-time stats panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "24px",
                minWidth: "280px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              }}
              className="hub-stats-panel"
            >
              <div style={{ position: "absolute", top: 0, left: "24px", transform: "translateY(-50%)", background: "#0056D2", color: "white", padding: "4px 12px", borderRadius: "100px", fontSize: "0.65rem", fontWeight: "700" }}>
                LIVE FEED
              </div>
              <p className="label-caps" style={{ color: "rgba(255,255,255,0.35)", marginBottom: "16px", fontSize: "0.6rem" }}>
                Monitor de Actividad
              </p>
              {REAL_TIME_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: i < REAL_TIME_STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <div>
                    <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", fontWeight: "500" }}>{stat.label}</p>
                    <p style={{ fontSize: "0.75rem", color: "#10B981", marginTop: "2px", fontWeight: "600" }}>{stat.trend}</p>
                  </div>
                  <span
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: "700",
                      fontSize: "1.4rem",
                      color: "white",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Social proof ticker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              marginTop: "40px",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: "100px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: "#10B981",
                animation: "pulse-glow 2s infinite",
              }}
            />
            <AnimatePresence mode="wait">
              <motion.p
                key={activeProof}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}
              >
                {socialProofMessages[activeProof]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── FLOWING SERVICES MENU ── */}
      <section style={{ padding: "0 0 96px", background: "var(--bg-inverse)" }}>
        <div className="container-main">
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            paddingBottom: "32px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            marginBottom: "48px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
               <span style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "rgba(255,255,255,0.4)" }}>[ REESTRUCTURACIÓN_ESTÉTICA ]</span>
               <h2 className="display-h2" style={{ color: "white", fontSize: "1.5rem" }}>Capacidades Directas</h2>
            </div>
            <div style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "#0056D2", fontWeight: "700" }}>
              LN-55/RDR-80: READY
            </div>
          </div>
        </div>

        <div style={{ position: "relative", minHeight: "720px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <FlowingMenu 
              items={SERVICES_DATA.map((service, i) => ({
                  link: `/servicios/${service.slug}`,
                  text: service.name,
                  image: service.image,
                  speed: 15,
                  textColor: "rgba(255,255,255,0.9)",
                  marqueeBgColor: "#0056D2",
                  marqueeTextColor: "#ffffff",
                  borderColor: "rgba(255,255,255,0.08)",
              }))}
              speed={15}
              bgColor="transparent"
          />
        </div>
      </section>


      {/* --- ADD SUBTLE RADAR BACKGROUND ANIMATION --- */}
      <style jsx global>{`
        @keyframes radar-ping {
          0% { transform: scale(0.5); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        .radar-background::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 400px;
          height: 400px;
          border: 1px solid rgba(0, 86, 210, 0.2);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: radar-ping 4s infinite;
          pointer-events: none;
        }
        .radar-background::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200px;
          height: 200px;
          border: 1px dashed rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: radar-ping 6s infinite reverse;
          pointer-events: none;
        }
      `}</style>

      {/* ── WHY US ── */}
      <section style={{ padding: "96px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr 1fr",
              gap: "1px",
              background: "var(--border-base)",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--border-base)",
            }}
            className="why-grid"
          >
            {[
              { icon: TrendingUp, label: "Economía de escala real", desc: "El precio por pieza baja hasta un 65% a partir de 100 unidades. Sin trampa." },
              { icon: Zap, label: "Entrega puntual garantizada", desc: "98.4% de pedidos entregados en fecha. Los contratos empresariales lo exigen." },
              { icon: Award, label: "14 puntos de control QA", desc: "Cada prenda pasa por revisión antes de salir. Sin excepciones por volumen." },
              { icon: Clock, label: "Cotización en 24h", desc: "Propuesta estratégica completa con desglose de costos. Sin calls de ventas." },
            ].map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: "40px 32px",
                  background: "white",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "52px", height: "52px",
                    background: "rgba(0,86,210,0.08)",
                    borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 16px",
                    color: "var(--accent-primary)",
                  }}
                >
                  <Icon size={22} />
                </div>
                <p style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1rem", marginBottom: "8px" }}>
                  {label}
                </p>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.6" }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ background: "var(--bg-inverse)", padding: "96px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "700px", height: "300px",
            background: "radial-gradient(ellipse, rgba(0,86,210,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="container-main" style={{ position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <p className="label-caps" style={{ color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>
              Combina técnicas · Sin mínimos cruzados
            </p>
            <h2 className="display-h2" style={{ color: "white", marginBottom: "20px" }}>
              Un solo proveedor.
              <br />
              <span style={{ color: "#0056D2" }}>Ocho capacidades.</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "40px", maxWidth: "440px", margin: "0 auto 40px", lineHeight: "1.7" }}>
              Textil, señalética, diseño e identidad digital desde un solo lugar. Sin costos de coordinación entre proveedores.
            </p>
            <Link href="/b2b/configurador" className="btn btn-primary btn-lg" id="hub-bottom-cta">
              Configurar mi pedido completo
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>


      <style jsx>{`
        @media (max-width: 1024px) {
          .hub-header-grid { grid-template-columns: 1fr !important; }
          .hub-stats-panel { display: none !important; }
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

