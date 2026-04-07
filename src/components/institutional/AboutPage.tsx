"use client";

import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Box, 
  Activity, 
  ShieldCheck, 
  Award, 
  Truck, 
  Cpu, 
  ClipboardCheck, 
  History, 
  Users, 
  Scale, 
  Globe2,
  Check,
  Zap,
  Eye,
  Target
} from "lucide-react";

const VALUE_PROPOSITION = [
  { 
    title: "Maestría de Autor", 
    desc: "Acabados de alta densidad y gestión de color que elevan la percepción de su marca en cada pieza.",
    commitment: "Excelencia Visual",
    icon: Award,
    color: "#2D79FF"
  },
  { 
    title: "Escala Sin Curva", 
    desc: "Capacidad para absorber grandes volúmenes manteniendo el detalle artesanal y la precisión técnica.",
    commitment: "Potencia Operativa",
    icon: Zap,
    color: "#FF3D00"
  },
  { 
    title: "Visión Estratégica", 
    desc: "No solo producimos; optimizamos su lenguaje visual para maximizar el impacto en su mercado.",
    commitment: "Socio Creativo",
    icon: Eye,
    color: "#00E676"
  },
  { 
    title: "Logística de Autoridad", 
    desc: "Distribución inteligente y plazos inamovibles diseñados para el ritmo del retail nacional.",
    commitment: "Puntualidad Real",
    icon: Target,
    color: "#7C4DFF"
  },
];

const B2B_ADVANTAGES = [
  {
    title: "Logística de Alto Volumen & Capilaridad Nacional",
    desc: "Implementamos sistemas de distribución inteligentes diseñados para las exigencias de cadenas de retail y corporativos. Garantizamos tiempos de entrega competitivos mediante una red propia y socios estratégicos que cubren todo el territorio nacional.",
    icon: Truck,
    tags: ["Entrega Just-in-Time", "Distribución Multi-punto", "Cobertura Nacional"]
  },
  {
    title: "Capacidad de Producción de Vanguardia: Ecosistema 4.0",
    desc: "Operamos en un taller de 1,200m² con tecnología de última generación que fusiona la visión estética con el acabado artesanal. Nuestra infraestructura garantiza repetibilidad absoluta, permitiendo escalar pedidos con la misma calidad superior en cada pieza.",
    icon: Cpu,
    tags: ["Tecnología de Punta", "DTF Gran Formato", "Capacidad 50k+ Pzas"]
  },
  {
    title: "Maestría en Materiales & Asesoría Experta",
    desc: "Más que producción, ofrecemos soluciones de marca. Analizamos el entorno de uso de sus productos para recomendar la combinación exacta de sustratos, gramajes y técnicas que aseguren la máxima durabilidad y un impacto visual superior.",
    icon: ClipboardCheck,
    tags: ["Asesoría de Durabilidad", "Selección de Fibras", "Garantía de Resistencia"]
  },
];

const SECTORS = [
  "Sector Gubernamental", "Hospitalidad & Turismo", "Industria Médica", "Corporativo B2B", "Retail & Eventos"
];

const PRECISION_CYCLE = [
  {
    title: "Gestión de Color & Diseño",
    desc: "Optimización creativa de archivos para garantizar una fidelidad cromática absoluta y detalle en cada aplicación.",
    icon: ClipboardCheck,
    color: "#2D79FF"
  },
  {
    title: "Curaduría de Materiales",
    desc: "Selección técnica de sustratos premium: desde hilos de alta densidad hasta técnicas avanzadas y tintas ecológicas.",
    icon: Scale,
    color: "#FF3D00"
  },
  {
    title: "Producción de Alta Densidad",
    desc: "Ejecución con tecnología de última generación para garantizar la misma calidad excepcional en todo su proyecto.",
    icon: Cpu,
    color: "#00E676"
  },
  {
    title: "Logística de Entrega",
    desc: "Control de calidad riguroso y distribución eficiente optimizada para cadenas de retail y empresas nacionales.",
    icon: Truck,
    color: "#7C4DFF"
  }
];

const TEAM = [
  {
    name: "Ricardo Moreno",
    role: "Director de Producción",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop",
    bio: "Experto en optimización de procesos de alta calidad. 18 años liderando la ejecución de proyectos creativos a gran escala.",
  },
  {
    name: "Ana Luisa Reyes",
    role: "Directora de Arte & Color",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b830?w=300&auto=format&fit=crop",
    bio: "Especialista en gestión cromática y pre-prensa digital. Garantiza la integridad visual de marcas globales.",
  },
  {
    name: "Jorge Espinoza",
    role: "Director de Producción Textil",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop",
    bio: "Experto en tecnología Brother de alta densidad. Maestro en técnicas de bordado 3D y de alta gama.",
  },
];

export function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const cycleRef = useRef(null);
  const cycleInView = useInView(cycleRef, { once: true, margin: "-100px" });

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  // Hero Parallax values
  const heroY = useTransform(smoothProgress, [0, 0.2], [0, 200]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 1.1]);

  return (
    <div ref={containerRef} style={{ background: "var(--bg-base)" }}>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "var(--accent-primary)",
          transformOrigin: "0%",
          scaleX: smoothProgress,
          zIndex: 100
        }}
      />

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          padding: "160px 0 100px",
          background: "#000",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&auto=format&fit=crop&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            y: heroY,
            scale: heroScale,
            opacity: 0.4
          }}
        />
        <motion.div 
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 100%)",
            opacity: useTransform(smoothProgress, [0, 0.2], [1, 0.5])
          }}
        />

        <div className="container-main" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "840px" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div 
                className="section-label" 
                style={{ 
                  background: "rgba(255,255,255,0.05)", 
                  borderColor: "rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.7)" 
                }}
              >
                <div className="section-label-dot" style={{ background: "#2D79FF" }} />
                Trayectoria Creativa en San Luis Río Colorado, Son.
              </div>
              <h1 className="display-h1" style={{ color: "white", marginBottom: "32px", lineHeight: "1.1" }}>
                Artesanía Digital.
                <br />
                <span style={{ color: "#2D79FF" }}>Impacto Visual.</span>
              </h1>
              <p className="body-lg" style={{ color: "rgba(255,255,255,0.7)", maxWidth: "600px", lineHeight: "1.7" }}>
                Elevamos el estándar de la producción gráfica en la región desde 2006. Ubicados estratégicamente en San Luis Río Colorado, fusionamos la maestría del diseño creativo con la capacidad operativa de un taller de vanguardia.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Marquee Sectors */}
      <div style={{ background: "#000", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "20px 0" }}>
        <div style={{ display: "flex", overflow: "hidden", whiteSpace: "nowrap" }}>
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ display: "flex", gap: "60px", padding: "0 30px" }}
          >
            {[...SECTORS, ...SECTORS].map((sector, i) => (
              <span 
                key={i} 
                className="label-caps" 
                style={{ color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: "10px" }}
              >
                <Globe2 size={14} /> {sector}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Dynamic Background Elements - Deep Parallax */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <motion.div 
          style={{ 
            position: "absolute", 
            top: "15%", 
            left: "5%", 
            fontSize: "40vw", 
            fontWeight: "900", 
            color: "var(--accent-primary)", 
            opacity: 0.015,
            lineHeight: 1,
            letterSpacing: "-0.1em",
            y: useTransform(smoothProgress, [0, 1], [0, -200])
          }}
        >
          55
        </motion.div>
        
        <motion.div 
          style={{ 
            position: "absolute", 
            bottom: "10%", 
            right: "5%", 
            width: "300px",
            height: "300px",
            border: "1px solid var(--accent-primary)",
            borderRadius: "50%",
            opacity: 0.05,
            y: useTransform(smoothProgress, [0, 1], [0, 150])
          }} 
        />
      </div>

      {/* Value Proposition & Commitment - Bento Layout */}
      <section className="section-gap" ref={statsRef} style={{ background: "var(--bg-base)" }}>
        <div className="container-main">
          <div className="section-header" style={{ marginBottom: "60px", maxWidth: "800px" }}>
            <div className="section-label">
              <div className="section-label-dot" style={{ background: "#2D79FF" }} />
              Nuestro Compromiso
            </div>
            <h2 className="display-h2" style={{ lineHeight: "1.1" }}>
              Por qué confiar su marca <br />
              <span style={{ color: "var(--accent-primary)" }}>a nuestro taller creativo.</span>
            </h2>
          </div>

          <div 
            style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(3, 1fr)", 
              gridAutoRows: "minmax(300px, auto)",
              gap: "24px" 
            }} 
            className="bento-commitment-grid"
          >
            {VALUE_PROPOSITION.map((item, i) => {
              // Asymmetric distribution: 1st and 4th are double width
              const gridColumn = (i === 0 || i === 3) ? "span 2" : "span 1";
              
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    gridColumn,
                    background: "var(--bg-secondary)",
                    padding: (i === 0 || i === 3) ? "60px 48px" : "48px 32px",
                    borderRadius: "32px",
                    border: "1px solid var(--border-base)",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    justifyContent: "center",
                    y: useTransform(smoothProgress, [0.1, 0.5], [0, (i % 2 === 0 ? -40 : 40)])
                  }}
                  className="value-card-premium"
                >
                  <div style={{ 
                    position: "absolute", 
                    top: "-40px", 
                    right: "-40px", 
                    width: "200px", 
                    height: "200px", 
                    background: `${item.color}05`, 
                    borderRadius: "50%",
                    filter: "blur(60px)"
                  }} />

                  <div style={{ color: item.color, marginBottom: "32px" }}>
                    <item.icon size={(i === 0 || i === 3) ? 48 : 36} strokeWidth={1.2} />
                  </div>
                  
                  <div style={{ maxWidth: (i === 0 || i === 3) ? "500px" : "100%" }}>
                    <h3 
                      style={{ 
                        fontSize: (i === 0 || i === 3) ? "1.75rem" : "1.25rem", 
                        fontWeight: "800", 
                        marginBottom: "20px", 
                        color: "var(--text-main)",
                        fontFamily: "Space Grotesk, sans-serif",
                        letterSpacing: "-0.02em",
                        lineHeight: "1.2"
                      }}
                    >
                      {item.title}
                    </h3>
                    
                    <p 
                      style={{ 
                        color: "var(--text-muted)", 
                        fontSize: (i === 0 || i === 3) ? "1.05rem" : "0.9rem", 
                        lineHeight: "1.7",
                        marginBottom: "40px"
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>

                  <div 
                    style={{ 
                      padding: "10px 20px", 
                      background: `${item.color}10`, 
                      borderRadius: "100px", 
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      width: "fit-content",
                      border: `1px solid ${item.color}15`
                    }}
                  >
                    <div style={{ width: "6px", height: "1px", background: item.color }} />
                    <span 
                      style={{ 
                        fontSize: "0.7rem", 
                        fontWeight: "800", 
                        color: item.color, 
                        letterSpacing: "0.15em",
                        textTransform: "uppercase"
                      }}
                    >
                      {item.commitment}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Pillars - High Contrast Editorial Layout */}
      <section 
        className="section-gap" 
        style={{ 
          background: "#050505", 
          color: "white", 
          borderTop: "1px solid rgba(255,255,255,0.05)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Subtle glow background */}
        <motion.div style={{ 
          position: "absolute", 
          bottom: "-10%", 
          left: "-5%", 
          width: "40%", 
          height: "60%", 
          background: "radial-gradient(circle, rgba(45,121,255,0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          scale: useTransform(smoothProgress, [0.3, 0.6], [0.8, 1.2]),
          opacity: useTransform(smoothProgress, [0.3, 0.5], [0, 1])
        }} />

        <div className="container-main">
          <div 
            style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr", 
              gap: "80px", 
              alignItems: "center" 
            }} 
            className="philosophy-grid-new"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div 
                className="section-label" 
                style={{ 
                  background: "rgba(255,255,255,0.05)", 
                  borderColor: "rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.6)" 
                }}
              >
                <div className="section-label-dot" style={{ background: "#2D79FF" }} />
                Un mismo propósito
              </div>
              
              <h2 
                className="display-h1" 
                style={{ 
                  marginBottom: "48px", 
                  color: "white",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: "1.05",
                  letterSpacing: "-0.04em" 
                }}
              >
                Cinco pilares. <br />
                <span 
                  style={{ 
                    background: "linear-gradient(90deg, #2D79FF, #60A5FA)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}
                >
                  Una misma obsesión.
                </span>
              </h2>

              <div 
                style={{ 
                  display: "grid", 
                  gridTemplateColumns: "1fr", 
                  gap: "32px",
                  borderLeft: "1px solid rgba(255,255,255,0.1)",
                  paddingLeft: "32px"
                }}
              >
                {[
                  { title: "Identidad", desc: "Honramos la esencia de cada marca." },
                  { title: "Producción", desc: "Excelencia en el detalle sin errores." },
                  { title: "Presencia", desc: "Impacto visual en cada entrega." },
                  { title: "Marca", desc: "Construimos valor a largo plazo." },
                  { title: "Visión", desc: "Innovación creativa constante." }
                ].map((item, idx) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    viewport={{ once: true }}
                  >
                    <h4 style={{ fontSize: "1.1rem", fontWeight: "800", marginBottom: "4px", color: "white" }}>
                      {item.title}
                    </h4>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", lineHeight: "1.5" }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              style={{ position: "relative" }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div 
                style={{ 
                  borderRadius: "40px", 
                  overflow: "hidden", 
                  aspectRatio: "1/1", 
                  boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
                  position: "relative",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&auto=format&fit=crop"
                  alt="Equipo especializado en producción"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                
                {/* Overlaying Info Glass */}
                <div 
                  style={{ 
                    position: "absolute", 
                    bottom: "40px", 
                    left: "40px", 
                    background: "rgba(45, 121, 255, 0.2)", 
                    backdropFilter: "blur(20px)",
                    color: "white",
                    padding: "32px",
                    borderRadius: "32px",
                    maxWidth: "280px",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                  }}
                >
                  <div style={{ fontSize: "1.75rem", fontWeight: "900", marginBottom: "8px", letterSpacing: "-0.02em" }}>
                    100% In-House
                  </div>
                  <p style={{ opacity: 0.8, fontSize: "0.9rem", lineHeight: "1.4" }}>
                    Control total del proceso creativo desde el primer trazo hasta la entrega final.
                  </p>
                </div>
              </div>

              {/* Decorative Floating Element */}
              <div 
                style={{ 
                  position: "absolute", 
                  top: "-30px", 
                  right: "20px", 
                  width: "120px", 
                  height: "120px", 
                  background: "var(--accent-primary)", 
                  borderRadius: "50%",
                  mixBlendMode: "overlay",
                  filter: "blur(40px)",
                  opacity: 0.5
                }} 
              />
            </motion.div>
          </div>
        </div>
        
      </section>

      {/* B2B Advantages - Alternating Zig-Zag Layout */}
      <section className="section-gap" style={{ background: "var(--bg-base)" }}>
        <div className="container-main">
          <div className="section-header" style={{ marginBottom: "100px" }}>
            <div className="section-label">
              <div className="section-label-dot" style={{ background: "#2D79FF" }} />
              Infraestructura Operativa
            </div>
            <h2 className="display-h2" style={{ maxWidth: "600px" }}>
              Potencia estratégica <br />
              <span style={{ color: "var(--accent-primary)" }}>diseñada para su empresa.</span>
            </h2>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "120px" }}>
            {[
              {
                ...B2B_ADVANTAGES[0],
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop",
                reverse: false
              },
              {
                ...B2B_ADVANTAGES[1],
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop",
                reverse: true
              },
              {
                ...B2B_ADVANTAGES[2],
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
                reverse: false
              }
            ].map((adv, i) => (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ 
                  display: "grid", 
                  gridTemplateColumns: "1.1fr 0.9fr", 
                  gap: "80px", 
                  alignItems: "center",
                  direction: adv.reverse ? "rtl" : "ltr"
                }}
                className="zigzag-row"
              >
                <div style={{ direction: "ltr" }}>
                  <div style={{ borderRadius: "32px", overflow: "hidden", aspectRatio: "16/10", boxShadow: "0 30px 60px rgba(0,0,0,0.1)", border: "1px solid var(--border-base)" }}>
                    <img
                      src={adv.image}
                      alt={adv.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </div>
                
                <div style={{ direction: "ltr" }}>
                  <div style={{ color: "var(--accent-primary)", marginBottom: "24px" }}>
                    <adv.icon size={44} strokeWidth={1.2} />
                  </div>
                  <h3 style={{ fontSize: "2.2rem", fontWeight: "800", marginBottom: "24px", fontFamily: "Space Grotesk, sans-serif", lineHeight: "1.1", letterSpacing: "-0.03em" }}>
                    {adv.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "32px", fontSize: "1.05rem" }}>
                    {adv.desc}
                  </p>
                  
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                    {adv.tags.map(tag => (
                      <div key={tag} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 16px", borderRadius: "100px", background: "var(--bg-secondary)", border: "1px solid var(--border-base)", fontSize: "0.85rem", fontWeight: "600" }}>
                        <Check size={14} style={{ color: "var(--accent-primary)" }} />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Cycle - Connected Timeline Layout */}
      <section 
        className="section-gap" 
        style={{ 
          background: "var(--bg-secondary)", 
          position: "relative",
          overflow: "hidden"
        }} 
        ref={cycleRef}
      >
        <div className="container-main">
          <div className="section-header" style={{ marginBottom: "100px", textAlign: "center" }}>
            <div className="section-label" style={{ margin: "0 auto 16px" }}>
              <div className="section-label-dot" style={{ background: "#2D79FF" }} />
              El Camino a la Excelencia
            </div>
            <h2 className="display-h2" style={{ maxWidth: "800px", margin: "0 auto" }}>
              Ecosistema de producción <span style={{ color: "var(--accent-primary)" }}>diseñado para la escala.</span>
            </h2>
          </div>

          <div style={{ position: "relative" }} className="timeline-container-outer">
            {/* Desktop Connection Line - Animated */}
            <svg 
              style={{ 
                position: "absolute", 
                top: "40px", 
                left: "10%", 
                right: "10%", 
                width: "80%",
                height: "2px",
                zIndex: 0
              }} 
              className="desktop-timeline-line"
              viewBox="0 0 800 2"
              fill="none"
            >
              <motion.path
                d="M 0 1 H 800"
                stroke="var(--border-base)"
                strokeWidth="2"
                strokeDasharray="8 12"
                style={{
                  pathLength: useTransform(smoothProgress, [0.6, 0.85], [0, 1])
                }}
              />
            </svg>

            <div 
              style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(4, 1fr)", 
                gap: "40px",
                position: "relative",
                zIndex: 1
              }} 
              className="timeline-steps-grid"
            >
              {PRECISION_CYCLE.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
                >
                  <div 
                    style={{ 
                      width: "80px", 
                      height: "80px", 
                      borderRadius: "50%", 
                      background: "var(--bg-base)", 
                      border: `2px solid ${p.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: p.color,
                      marginBottom: "32px",
                      boxShadow: `0 10px 30px -5px ${p.color}20`,
                      position: "relative"
                    }}
                  >
                    <p.icon size={32} strokeWidth={1.5} />
                    <div 
                      style={{ 
                        position: "absolute", 
                        bottom: "-5px", 
                        right: "-5px", 
                        width: "28px", 
                        height: "28px", 
                        background: p.color, 
                        color: "white", 
                        borderRadius: "50%", 
                        fontSize: "0.75rem", 
                        fontWeight: "900",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "3px solid var(--bg-secondary)"
                      }}
                    >
                      {i + 1}
                    </div>
                  </div>
                  
                  <h3 
                    style={{ 
                      fontSize: "1.35rem", 
                      fontWeight: "800", 
                      marginBottom: "16px", 
                      color: "var(--text-main)",
                      fontFamily: "Space Grotesk, sans-serif"
                    }}
                  >
                    {p.title}
                  </h3>
                  
                  <p 
                    style={{ 
                      color: "var(--text-muted)", 
                      fontSize: "0.95rem", 
                      lineHeight: "1.6",
                      margin: 0,
                      maxWidth: "240px"
                    }}
                  >
                    {p.desc}
                  </p>

                  <div 
                    style={{ 
                      marginTop: "24px", 
                      padding: "6px 12px", 
                      background: `${p.color}10`, 
                      borderRadius: "6px", 
                      fontSize: "0.65rem", 
                      fontWeight: "800", 
                      color: p.color, 
                      letterSpacing: "0.1em" 
                    }} 
                    className="label-caps"
                  >
                    ESTÁNDAR CERTIFICADO
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
      </section>

      {/* Team Section - Editorial Layout */}
      <section className="section-gap" style={{ background: "var(--bg-base)" }}>
        <div className="container-main">
          <div className="section-header" style={{ marginBottom: "80px" }}>
            <div className="section-label">
              <div className="section-label-dot" style={{ background: "#2D79FF" }} />
              Mentes Creativas
            </div>
            <h2 className="display-h2">El talento que materializa su visión.</h2>
          </div>

          <div 
            style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(3, 1fr)", 
              gap: "40px" 
            }} 
            className="team-editorial-grid"
          >
            {TEAM.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  className="member-card-editorial"
                  style={{ 
                    position: "relative",
                    y: useTransform(smoothProgress, [0.7, 1], [40, -40])
                  }}
                >
                <div 
                  style={{ 
                    aspectRatio: "3/4", 
                    overflow: "hidden", 
                    borderRadius: "32px", 
                    marginBottom: "32px",
                    position: "relative",
                    border: "1px solid var(--border-base)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.05)"
                  }}
                  className="member-image-container"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
                    className="member-image"
                  />
                  <div 
                    style={{ 
                      position: "absolute", 
                      inset: 0, 
                      background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)",
                      opacity: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      padding: "40px"
                    }}
                  >
                    <div className="label-caps" style={{ color: "#2D79FF", fontSize: "0.7rem", marginBottom: "8px" }}>{member.role}</div>
                    <h3 style={{ color: "white", fontSize: "1.75rem", fontWeight: "900", letterSpacing: "-0.03em" }}>{member.name}</h3>
                  </div>
                </div>
                
                <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: "1.7", padding: "0 10px" }}>
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced Visuals */}
      <section 
        style={{ 
          padding: "160px 0", 
          background: "#000", 
          overflow: "hidden", 
          position: "relative",
          margin: "40px 24px",
          borderRadius: "60px"
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 0.1, backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        
        {/* Decorative Light Leak */}
        <div style={{ 
          position: "absolute", 
          top: "50%", 
          left: "50%", 
          transform: "translate(-50%, -50%)",
          width: "100%", 
          height: "100%", 
          background: "radial-gradient(circle, rgba(45,121,255,0.15) 0%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none"
        }} />

        <div className="container-main" style={{ position: "relative", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 
              className="display-h1" 
              style={{ 
                color: "white", 
                marginBottom: "40px",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: "1",
                letterSpacing: "-0.05em"
              }}
            >
              Eleve su presencia <br />
              <span style={{ color: "#2D79FF" }}>hoy mismo.</span>
            </h2>
            <p className="body-lg" style={{ color: "rgba(255,255,255,0.6)", marginBottom: "60px", maxWidth: "600px", margin: "0 auto 60px" }}>
              Nuestra infraestructura estratégica está lista para materializar sus proyectos más ambiciosos con la calidad de un taller de autor.
            </p>
            <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/b2b/configurador" className="btn btn-primary btn-lg" style={{ padding: "20px 40px" }}>
                Proyectar Escala B2B
                <ArrowRight size={20} />
              </Link>
              <Link href="/contacto" className="btn btn-ghost-white btn-lg" style={{ padding: "20px 40px" }}>
                Asesoría Directa
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        /* Bento Grid Section */
        @media (max-width: 991px) {
          .bento-commitment-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .bento-commitment-grid > :global(div) {
            grid-column: span 1 !important;
            padding: 40px 24px !important;
          }
        }
        @media (max-width: 767px) {
          .bento-commitment-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* Philosophy Section */
        @media (max-width: 991px) {
          .philosophy-grid-new {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
          }
        }

        /* Zigzag Section */
        @media (max-width: 991px) {
          .zigzag-row {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            direction: ltr !important;
          }
        }

        /* Timeline Section */
        @media (max-width: 991px) {
          .desktop-timeline-line { display: none; }
          .timeline-steps-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .timeline-container-outer::before {
            content: '';
            position: absolute;
            top: 40px;
            bottom: 40px;
            left: 50%;
            width: 2px;
            background: var(--border-base);
            z-index: 0;
          }
        }

        /* Team Editorial Section */
        .member-card-editorial:hover .member-image {
          transform: scale(1.05);
        }
        @media (max-width: 991px) {
          .team-editorial-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 767px) {
          .team-editorial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
