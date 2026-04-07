"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, 
  Award, 
  Shield, 
  Zap, 
  CheckCircle2, 
  Layers, 
  Box, 
  Activity, 
  MessageSquare,
  Truck 
} from "lucide-react";
import RotatingText from "@/components/ui/RotatingText";
import SplitText from "@/components/ui/SplitText";

const HERO_STATS = [
  { value: "18+", label: "Años de maestría" },
  { value: "500K+", label: "Prendas entregadas" },
  { value: "200+", label: "Clientes corporativos" },
];

export function HeroParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 160]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.05]);
  const textY = useTransform(scrollY, [0, 600], [0, 60]);

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // If it's already loaded or we don't have the loader active, it's ready.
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

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "700px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
      aria-label="Hero principal"
    >
      {/* Background Image Parallax */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          willChange: "transform",
          y,
        }}
      >
        <motion.div style={{ scale, position: "absolute", inset: "-10%", willChange: "transform" }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(/h1.png)`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>
          </motion.div>

          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(10,15,26,0.85) 0%, rgba(10,15,26,0.6) 50%, rgba(10,15,26,0.4) 100%)",
            }}
          />

          {/* Texture grid overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              opacity: 0.5,
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <motion.div
            className="container-main"
            style={{
              y: textY,
              opacity,
              position: "relative",
              zIndex: 2,
              paddingTop: "80px",
              willChange: "transform",
            }}
          >
            <div style={{ maxWidth: "900px" }}>
              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 16px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "100px",
                    marginBottom: "32px",
                  }}
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#10B981",
                      animation: "pulse-glow 2s infinite",
                    }}
                  />
                  <span style={{ fontSize: "0.7rem", fontWeight: "800", color: "#60A5FA", letterSpacing: "0.1em" }}>
                    Planta de Producción · San Luis Río Colorado, Son.
                  </span>
                </div>
              </motion.div>

              {/* H1 Word by word */}
              <h1 
                className="display-h1" 
                style={{ 
                  color: "white", 
                  marginBottom: "32px", 
                  lineHeight: "1.1",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  gap: "0.25em"
                }}
              >
                <SplitText 
                  text="Materializamos" 
                  delay={40} 
                  duration={0.8} 
                  splitType="chars" 
                  textAlign="left" 
                  tag="span" 
                  initialDelay={0} 
                  animationActive={isReady}
                />
                <SplitText 
                  text=" tu" 
                  delay={40} 
                  duration={0.8} 
                  splitType="chars" 
                  textAlign="left" 
                  tag="span" 
                  initialDelay={0.4} 
                  animationActive={isReady}
                />
                <motion.span 
                  initial={{opacity:0, y:20}} 
                  animate={isReady ? {opacity:1, y:0} : {opacity:0, y:20}} 
                  transition={{duration:0.6, delay: 0.8}} 
                  style={{ 
                    display: "inline-flex", 
                    color: "#2D79FF", 
                    minWidth: "5.5em", // Fixed width to prevent "jumping" text
                    justifyContent: "flex-start",
                    overflow: "visible"
                  }}
                >
                  <RotatingText
                    texts={['Identidad', 'Producción', 'Presencia', 'Marca', 'Visión']}
                    mainClassName="overflow-visible relative"
                    staggerFrom="first"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={isReady ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    staggerDuration={0.03}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    rotationInterval={3500}
                  />
                </motion.span>
              </h1>

          {/* Subtitle */}
          <motion.p
            className="body-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            style={{
              color: "rgba(255,255,255,0.65)",
              marginBottom: "48px",
              maxWidth: "600px",
              lineHeight: "1.6"
            }}
          >
            Aliados estratégicos en diseño, producción integral y soluciones digitales. Transformamos tu visión en una marca con autoridad, presencia e identidad única.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
          >
            <Link
              href="/b2b/configurador"
              className="btn btn-primary btn-lg"
              id="hero-cta-primary"
            >
              Cotizar Ahora — Gratis
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/catalogo"
              className="btn btn-ghost-white btn-lg"
              id="hero-cta-catalog"
            >
              Ver Catálogo
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "64px",
              paddingTop: "32px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              flexWrap: "wrap",
            }}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: "700",
                    fontSize: "2rem",
                    color: "white",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.5)",
                    marginTop: "4px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>


      {/* Scroll hint */}
      <motion.div
        style={{
          opacity,
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 2,
          willChange: "opacity",
        }}
      >
        <span className="label-caps" style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.65rem" }}>
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "48px",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)",
            animation: "float 2s ease-in-out infinite",
          }}
        />
      </motion.div>
    </section>
  );
}

// Trust Marquee
export function TrustMarquee() {
  const clients = [
    "UABC", "CETYS Universidad", "Taylor Farms", "Gobierno de BC",
    "Coppel", "Smart & Final", "Baja Ferries", "ISESALUD", "SDSU Tijuana",
    "UABC", "CETYS Universidad", "Taylor Farms", "Gobierno de BC",
    "Coppel", "Smart & Final", "Baja Ferries", "ISESALUD", "SDSU Tijuana",
  ];

  return (
    <section
      style={{
        background: "var(--bg-inverse)",
        padding: "40px 0",
      }}
      aria-label="Clientes corporativos"
    >
      <div
        style={{
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        <p className="label-caps" style={{ color: "rgba(255,255,255,0.3)" }}>
          Empresas que confían en nosotros
        </p>
      </div>

      <div className="trust-marquee-wrapper">
        <div
          className="animate-marquee"
          style={{
            display: "flex",
            gap: "48px",
            width: "max-content",
            alignItems: "center",
          }}
        >
          {clients.map((client, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "rgba(255,255,255,0.35)",
                fontFamily: "Space Grotesk, sans-serif",
                fontWeight: "600",
                fontSize: "1rem",
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap",
                transition: "color 300ms",
                cursor: "default",
              }}
            >
              <span
                style={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                }}
              />
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Bento Routing
const BENTO_ITEMS = [
  {
    id: "b2b",
    label: "Empresas",
    title: "Configurador B2B",
    description: "Sube tu logo, elige tu prenda, define tallas. Cotización en 3 pasos.",
    href: "/b2b/configurador",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
    accent: "#0056D2",
    tag: "Para empresas",
  },
  {
    id: "diseno",
    label: "Agencia",
    title: "Diseño Gráfico",
    description: "Identidad visual que vende.",
    href: "/servicios/diseno",
    image: "/Diseño.jpg",
    accent: "#7C3AED",
    tag: "Estratégico",
  },
  {
    id: "web",
    label: "Digital",
    title: "Desarrollo Web",
    description: "Tu marca en el mundo digital.",
    href: "/servicios/desarrollo-web",
    image: "/Web.png",
    accent: "#0EA5E9",
    tag: "Presencia",
  },
  {
    id: "bordado",
    label: "Técnica",
    title: "Bordado 3D",
    description: "Identidad en relieve tridimensional.",
    href: "/servicios/bordado",
    image: "/Bordado.jpg",
    accent: "#374151",
    tag: "Premium",
  },
  {
    id: "serigrafia",
    label: "Técnica",
    title: "Serigrafía",
    description: "Acabado Superior y alto volumen.",
    href: "/servicios/serigrafia",
    image: "/Serigrafia.png",
    accent: "#1B2A5E",
    tag: "Alto Volumen",
  },
];

export function BentoRouting() {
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

  return (
    <section className="section-gap" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-main">
        <div style={{ marginBottom: "60px" }}>
          <div className="section-label">
            <div className="section-label-dot" />
            Ecosistema Completo
          </div>
          <h2 className="display-h2" style={{ maxWidth: "560px" }}>
            Todo lo que necesita
            <br />
            <em style={{ fontStyle: "italic", color: "var(--text-muted)" }}>tu marca</em>.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "auto auto",
            gap: "16px",
          }}
          className="bento-routing-grid"
        >
          {BENTO_ITEMS.map((item, index) => (
            <BentoCard key={item.id} item={item} index={index} isReady={isReady} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .bento-routing-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function BentoCard({ 
  item, 
  index, 
  isReady 
}: { 
  item: (typeof BENTO_ITEMS)[0]; 
  index: number;
  isReady: boolean;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: y * 5, y: -x * 5 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const gridColumn = item.id === "b2b" ? "1 / 3" : "auto";

  return (
    <motion.a
      ref={cardRef}
      href={item.href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={isReady ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
      }}
      style={{
        gridColumn,
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        height: "100%",
        minHeight: "360px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        textDecoration: "none",
        transformStyle: "preserve-3d",
        cursor: "pointer",
      }}
      className="glare-card"
      id={`bento-${item.id}`}
    >
      {/* BG image with zoom */}
      <div className="img-zoom-container" style={{ position: "absolute", inset: 0 }}>
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(to top, ${item.accent}EE 0%, ${item.accent}60 40%, transparent 100%)`,
        }}
      />

      {/* Glare overlay */}
      <div className="glare-overlay" />

      {/* Content */}
      <div style={{ position: "relative", padding: "28px", zIndex: 1 }}>
        <span
          className="label-caps"
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "0.65rem",
            marginBottom: "8px",
            display: "block",
          }}
        >
          {item.tag}
        </span>
        <h3
          className="display-h3"
          style={{
            color: "white",
            marginBottom: "8px",
            fontSize: item.id === "b2b" || item.id === "bordado" ? "2rem" : "1.4rem",
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "0.9rem",
            lineHeight: "1.5",
            maxWidth: "360px",
          }}
        >
          {item.description}
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "20px",
            padding: "8px 16px",
            background: "rgba(255,255,255,0.12)",
            borderRadius: "4px",
            color: "white",
            fontSize: "0.85rem",
            fontWeight: "600",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Explorar
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.a>
  );
}

// Value Pillars section
const PILLARS = [
  {
    icon: Award,
    title: "Excelencia Técnica",
    description:
      "Cada prenda pasa por 14 puntos de control de calidad antes de salir del taller. Sin excepciones.",
  },
  {
    icon: Shield,
    title: "Certificación de Calidad",
    description:
      "Cumplimos normativas NOM-010 para señalética y estándares de durabilidad AATCC para tintas.",
  },
  {
    icon: Zap,
    title: "Capacidad de Volumen",
    description:
      "Infraestructura para 50,000 prendas/mes. Líneas dedicadas para clientes recurrentes B2B.",
  },
];

export function ValuePillars() {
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

  return (
    <section className="section-gap" style={{ background: "var(--bg-primary)" }}>
      <div className="container-main">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="pillars-grid"
        >
          <div>
            <div className="section-label">
              <div className="section-label-dot" />
              Por qué La 55
            </div>
            <h2 className="display-h2" style={{ marginBottom: "24px" }}>
              Más que impresión.
              <br />
              <span style={{ color: "var(--accent-primary)" }}>Artes Gráficas.</span>
            </h2>
            <p className="body-lg" style={{ color: "var(--text-muted)", marginBottom: "40px" }}>
              Hacer siempre y en todo lo mejor. Este principio no es marketing — es el estándar de calidad que sigue cada experto de nuestro taller, cada turno, cada pedido.
            </p>
            <Link href="/nosotros" className="btn btn-ghost" id="pillars-learn-more">
              Conocer el taller
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={isReady ? { opacity: 1, x: 0 } : {}}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "rgba(0,86,210,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--accent-primary)",
                  }}
                >
                  <pillar.icon size={22} />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: "700",
                      fontSize: "1.1rem",
                      marginBottom: "8px",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: "1.6", fontSize: "0.95rem" }}>
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}

// Process Flow Section
export function ProcessFlow() {
  const [isReady, setIsReady] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"]
  });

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

  const steps = [
    { 
      number: "01", 
      title: "Consultoría Técnica", 
      desc: "Definimos materiales, tintas y técnicas según el volumen y objetivo de tu proyecto.",
      icon: MessageSquare
    },
    { 
      number: "02", 
      title: "Optimización Digital", 
      desc: "Ajuste milimétrico de archivos gráficos para garantizar fidelidad absoluta en el sustrato.",
      icon: Layers
    },
    { 
      number: "03", 
      title: "Prototipado Físico", 
      desc: "Validación táctil y de color mediante muestras antes de iniciar la producción masiva.",
      icon: Box
    },
    { 
      number: "04", 
      title: "Producción Industrial", 
      desc: "Ejecución en serie con maquinaria de última generación y tiempos de entrega optimizados.",
      icon: Activity
    },
    { 
      number: "05", 
      title: "Logística e Inspección", 
      desc: "Inspección técnica rigurosa de cada prenda bajo estándares industriales antes del despacho final.",
      icon: Truck
    }
  ];

  return (
    <section className="section-gap" style={{ background: "var(--bg-secondary)", overflow: "hidden" }} ref={containerRef}>
      <div className="container-main">
        <div style={{ marginBottom: "80px" }}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={isReady ? { opacity: 1, x: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-label"
          >
            <div className="section-label-dot" />
            Metodología
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={isReady ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="display-h2"
          >
            Del concepto a la <br />
            <span style={{ color: "var(--accent-primary)" }}>perfección tangible.</span>
          </motion.h2>
        </div>

        <div style={{ position: "relative" }}>
          {/* Connecting Line (Desktop) */}
          <div className="process-connector-desktop" style={{ position: "absolute", top: "24px", left: "10%", right: "10%", height: "2px", zIndex: 0 }}>
            <svg width="100%" height="2" fill="none" style={{ overflow: "visible" }}>
              <motion.path
                d="M 0 1 L 1000 1"
                stroke="var(--accent-primary)"
                strokeWidth="2"
                strokeDasharray="4 6"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={isReady ? { pathLength: 1, opacity: 0.3 } : {}}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{ width: "100%" }}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "24px",
              position: "relative",
              zIndex: 1
            }}
            className="process-grid"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={isReady ? { opacity: 1, y: 0 } : {}}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 + 0.3 }}
                className="process-card"
                style={{ position: "relative" }}
              >
                <div 
                  className="process-number"
                  style={{ 
                    fontSize: "4.5rem", 
                    fontWeight: "980", 
                    color: "rgba(0,86,210,0.04)",
                    position: "absolute",
                    top: "-30px",
                    left: "-15px",
                    lineHeight: 1,
                    userSelect: "none",
                    fontFamily: "Space Grotesk, sans-serif"
                  }}
                >
                  {step.number}
                </div>
                
                <div 
                  style={{ 
                    width: "48px", 
                    height: "48px", 
                    background: "white", 
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                    color: "var(--accent-primary)",
                    position: "relative",
                    zIndex: 2,
                    border: "1px solid rgba(0,86,210,0.1)"
                  }}
                >
                  <step.icon size={20} />
                  
                  {/* Point node on the line */}
                  <div 
                    style={{ 
                      position: "absolute", 
                      width: "8px", 
                      height: "8px", 
                      background: "var(--accent-primary)", 
                      borderRadius: "50%",
                      top: "-25px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      boxShadow: "0 0 10px var(--accent-primary)",
                      opacity: 0.6
                    }}
                    className="desktop-only-node"
                  />
                </div>

                <div style={{ position: "relative", zIndex: 2 }}>
                  <h3 
                    style={{ 
                      fontFamily: "Space Grotesk, sans-serif", 
                      fontWeight: "700",
                      fontSize: "1.15rem",
                      letterSpacing: "-0.01em",
                      marginBottom: "12px",
                      color: "var(--text-main)"
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .process-card {
          padding: 20px;
          border-radius: 20px;
          transition: transform 300ms, background 300ms;
        }
        .process-card:hover {
          transform: translateY(-5px);
          background: rgba(255,255,255,0.4);
        }
        
        @media (max-width: 1100px) {
          .process-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .process-connector-desktop, .desktop-only-node {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .process-grid {
            grid-template-columns: 1fr !important;
            gap: 56px !important;
          }
        }
        @media (min-width: 1101px) {
          .desktop-only-node {
            display: block;
          }
        }
        @media (max-width: 1100px) {
          .desktop-only-node {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

// CTA Banner
export function CTABanner() {
  return (
    <section
      style={{
        background: "var(--bg-inverse)",
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Accent glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "300px",
          background: "radial-gradient(ellipse, rgba(0,86,210,0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-main" style={{ position: "relative", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "24px" }}>
            Cotización gratuita en 24 horas
          </p>
          <h2
            className="display-h2"
            style={{ color: "white", marginBottom: "24px" }}
          >
            Tu identidad corporativa
            <br />
            merece precisión milimétrica.
          </h2>
          <p
            className="body-lg"
            style={{ color: "rgba(255,255,255,0.6)", marginBottom: "48px", maxWidth: "480px", margin: "0 auto 48px" }}
          >
            Sube tu logo. Elige tus prendas. Recibe una propuesta técnica completa sin compromiso.
          </p>
          <Link
            href="/b2b/configurador"
            className="btn btn-primary btn-lg"
            id="cta-banner-main"
          >
            Comenzar Cotización B2B
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
