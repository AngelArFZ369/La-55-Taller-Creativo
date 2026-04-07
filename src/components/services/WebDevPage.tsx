"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle, Zap } from "lucide-react";
import RotatingText from "@/components/ui/RotatingText";
import SplitText from "@/components/ui/SplitText";
import DecryptedText from "@/components/ui/DecryptedText";
import LogoLoop from "@/components/ui/LogoLoop";
import { QuoteForm } from "./QuoteForm";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiFramer, SiVercel, SiCloudflare, SiSanity, 
  SiSupabase, SiPostgresql 
} from 'react-icons/si';

const WEB_PACKAGES = [
  {
    id: "landing",
    name: "Landing Page de Alto Impacto",
    price: "$12,500",
    duration: "10–14 días",
    tag: "Más rápido",
    tagColor: "#10B981",
    desc: "Una página perfecta vale más que diez mediocres. Diseño y desarrollo de página de aterrizaje optimizada para conversión. Ideal para lanzamientos, servicios y captación de leads.",
    features: [
      "Diseño personalizado (no templates)",
      "Animaciones scroll y microinteracciones",
      "Formulario de contacto funcional",
      "Google Analytics 4 integrado",
      "SEO técnico básico + meta tags",
      "Tiempo de carga < 2 segundos",
      "Responsive móvil, tablet y escritorio",
      "1 mes de soporte post-entrega",
    ],
  },
  {
    id: "sitio",
    name: "Sitio Corporativo Completo",
    price: "$24,900",
    duration: "3–5 semanas",
    tag: "Más solicitado",
    tagColor: "#0056D2",
    popular: true,
    desc: "Ecosistema completo: Home, Servicios, Nosotros, Portafolio y Contacto. CMS integrado para que actualices contenido sin tocar código.",
    features: [
      "Hasta 8 secciones/páginas únicas",
      "Panel de administración (CMS)",
      "Blog o sección de novedades",
      "Integración WhatsApp Business",
      "Google Maps + formularios avanzados",
      "SEO On-page completo",
      "Chat de WhatsApp flotante",
      "3 meses de soporte + hosting gestionado",
    ],
  },
  {
    id: "ecommerce",
    name: "Tienda en Línea / Catálogo B2B",
    price: "$38,000",
    duration: "5–8 semanas",
    tag: "Mayor ROI",
    tagColor: "#7C3AED",
    desc: "Catálogo de productos con cuotas de precio por perfil (B2B/B2C), carrito de compras, pasarela de pago y panel de pedidos. El ecosistema digital completo para vender en línea.",
    features: [
      "Catálogo ilimitado de productos",
      "Precios diferenciados B2B / B2C",
      "Integración MercadoPago / Stripe",
      "Panel de pedidos y clientes",
      "Inventario en tiempo real",
      "Notificaciones WhatsApp automáticas",
      "Reportería y métricas de venta",
      "6 meses de soporte + SLA garantizado",
    ],
  },
];

const TECH_STACK = [
  { name: "Next.js 14", desc: "Framework React con SSG/SSR", category: "Frontend", emoji: "⚡" },
  { name: "TypeScript", desc: "Código tipado y mantenible", category: "Frontend", emoji: "📘" },
  { name: "Tailwind CSS", desc: "Estilos token-first", category: "Frontend", emoji: "🎨" },
  { name: "Framer Motion", desc: "Animaciones 60fps", category: "Frontend", emoji: "✨" },
  { name: "Vercel / Cloudflare", desc: "Deploy + CDN global", category: "Infraestructura", emoji: "🌐" },
  { name: "Sanity / Contentful", desc: "CMS headless flexible", category: "Backend", emoji: "📦" },
  { name: "Supabase / PlanetScale", desc: "Base de datos en la nube", category: "Backend", emoji: "🗄️" },
  { name: "Resend / WhatsApp API", desc: "Notificaciones y formularios", category: "Integrations", emoji: "📨" },
];

const PROCESS = [
  { n: "01", title: "Discovery & Wireframes", desc: "Mapeamos el journey del usuario, arquitectura de información y flujos clave. Wireframes de baja fidelidad para validar antes de diseñar." },
  { n: "02", title: "Diseño UI de alta fidelidad", desc: "Diseño completo en Figma con sistema de componentes. El cliente ve y aprueba exactamente lo que se va a construir." },
  { n: "03", title: "Desarrollo Sprint-based", desc: "Desarrollo en sprints de 1 semana. Acceso a un preview en vivo desde el día 1 para seguimiento en tiempo real." },
  { n: "04", title: "QA y optimización", desc: "Testing en Chrome, Safari, Firefox, iOS y Android. Lighthouse score mínimo 90 en Performance, SEO y Accessibility." },
  { n: "05", title: "Deploy y transferencia", desc: "Lanzamiento en producción con dominio personalizado. Capacitación de 1h para administrar el CMS. Documentación entregada." },
];

const PORTFOLIO_WEB = [
  { title: "E-commerce Textil La 55", type: "Next.js + Sanity", metrics: "LCP 1.2s · Score 97", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=700&auto=format&fit=crop" },
  { title: "Sistema B2B para Distribuidora", type: "Catálogo con precios por rol", metrics: "+340% conversión B2B", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&auto=format&fit=crop" },
  { title: "Landing de Servicios Industriales", type: "Landing + CRM integration", metrics: "CTR 8.4% desde Google Ads", img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700&auto=format&fit=crop" },
];

export function WebDevPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activePackage, setActivePackage] = useState(1); // Default: Sitio Corporativo

  return (
    <div style={{ background: "var(--bg-primary)" }}>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: "100svh", minHeight: "680px", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1920&auto=format&fit=crop&q=80"
            alt="Desarrollo de páginas web"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(5,25,65,0.97) 0%, rgba(10,15,26,0.8) 55%, rgba(0,5,20,0.5) 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Code grid pattern */}
        <div aria-hidden="true" style={{ position: "absolute", top: "20%", right: "5%", opacity: 0.06, fontFamily: "monospace", fontSize: "0.7rem", color: "#60A5FA", lineHeight: "1.4", pointerEvents: "none" }}>
          {["const brand = new La55();", "brand.deploy({ target: 'web' });", "await brand.scale(Infinity);", "// No límites de crecimiento", "export default LaMarca;"].map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>

        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center" }}>
          <div className="container-main" style={{ paddingTop: "80px" }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.8rem" }}>
              <Link href="/servicios" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Servicios</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.25)" />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Desarrollo Web</span>
            </nav>

            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", background: "rgba(96,165,250,0.12)", border: "1px solid rgba(96,165,250,0.25)", borderRadius: "100px", marginBottom: "24px" }}>
              <Zap size={13} color="#60A5FA" />
              <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#60A5FA", letterSpacing: "0.06em", textTransform: "uppercase" }}>LCP &lt; 2s · Lighthouse 95+ · 60fps</span>
            </div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h1 className="display-h1" style={{ color: "white", maxWidth: "800px", marginBottom: "8px", lineHeight: "1.05", display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: "16px", rowGap: "8px" }}>
                <SplitText
                  text="Desarrollo de"
                  delay={40}
                  duration={1}
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  textAlign="left"
                  tag="span"
                />
                <div style={{ display: "inline-flex" }}>
                  <RotatingText
                    texts={['Páginas Web', 'Sistemas B2B', 'E-commerce', 'Plataformas']}
                    mainClassName="px-2 bg-blue-500/10 text-blue-400 overflow-hidden rounded-xl pb-1"
                    staggerFrom="last"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={3500}
                  />
                </div>
              </h1>
              {/* Extra title text as requested by user */}
              <p style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
                fontWeight: "300",
                color: "#60A5FA",
                marginBottom: "20px",
                letterSpacing: "-0.01em",
              }}>
                <DecryptedText 
                  text="& Ecosistemas Digitales — Tu negocio en línea, sin compromisos técnicos." 
                  speed={35} 
                  maxIterations={15} 
                  animateOn="view" 
                  sequential={true} 
                />
              </p>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="body-lg" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "540px", marginBottom: "48px", lineHeight: "1.7" }}>
              Diseñamos y desarrollamos con Next.js, la misma tecnología que usan Netflix, TikTok y Vercel. Performance real, SEO real y código que escala sin límites. Sin templates de WordPress. Sin excusas.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#paquetes" className="btn btn-primary btn-lg" id="web-hero-cta">
                Ver paquetes y precios
                <ArrowRight size={18} />
              </a>
              <a href="#cotizar" className="btn btn-ghost-white btn-lg">Cotizar mi proyecto</a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
              style={{ display: "flex", gap: "48px", marginTop: "72px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}>
              {[
                { v: "95+", l: "Lighthouse score mínimo" },
                { v: "< 2s", l: "LCP garantizado" },
                { v: "Next.js", l: "Framework de producción" },
                { v: "∞", l: "Escalabilidad sin rediseño" },
              ].map(({ v, l }) => (
                <div key={l}>
                  <p style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.8rem", color: "white", letterSpacing: "-0.03em" }}>{v}</p>
                  <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── WHY NOT WORDPRESS ── */}
      <section style={{ background: "var(--bg-inverse)", padding: "64px 0" }}>
        <div className="container-main">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "32px", alignItems: "center" }} className="compare-banner">
            {/* WordPress column */}
            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "28px" }}>
              <p style={{ fontWeight: "700", color: "rgba(255,100,100,0.9)", marginBottom: "16px", fontSize: "0.9rem" }}>WordPress / WIX / Tiendanube</p>
              {[
                "Templates genéricos reconocibles a distancia",
                "Plugins que se rompen en actualizaciones",
                "Carga lenta por plugins acumulados",
                "SEO limitado sin configuración avanzada",
                "Hosting barato = downtime frecuente",
              ].map((d) => (
                <div key={d} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                  <span style={{ color: "#EF4444", flexShrink: 0 }}>✗</span>
                  <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)", lineHeight: "1.4" }}>{d}</span>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: "1.5rem" }}>vs</div>

            {/* Next.js column */}
            <div style={{ background: "rgba(0,86,210,0.08)", borderRadius: "12px", padding: "28px", border: "1px solid rgba(0,86,210,0.2)" }}>
              <p style={{ fontWeight: "700", color: "#60A5FA", marginBottom: "16px", fontSize: "0.9rem" }}>Next.js + Stack moderno (lo que hacemos)</p>
              {[
                "Diseño 100% personalizado — tu marca, no un template",
                "Código limpio sin dependencias que explotan",
                "LCP &lt; 2s garantizado en Lighthouse",
                "SEO técnico avanzado + structured data",
                "Deploy en edge global — cero downtime",
              ].map((d) => (
                <div key={d} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                  <CheckCircle size={14} color="#10B981" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", lineHeight: "1.4" }} dangerouslySetInnerHTML={{ __html: d }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section id="paquetes" style={{ padding: "96px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", marginBottom: "20px" }}>
              <div className="section-label-dot" />Paquetes Web
            </div>
            <h2 className="display-h3">Tres niveles de ambición digital.</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "8px" }}>Precios transparentes. Sin sorpresas. Sin horas extra ocultas.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="packages-grid">
            {WEB_PACKAGES.map((pkg, i) => (
              <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                onClick={() => setActivePackage(i)}
                id={`web-pkg-${pkg.id}`}
                style={{
                  background: "white", borderRadius: "20px", padding: "32px",
                  border: `2px solid ${activePackage === i ? "var(--accent-primary)" : "var(--border-base)"}`,
                  cursor: "pointer", transition: "all 200ms",
                  boxShadow: activePackage === i ? "0 16px 48px rgba(0,86,210,0.1)" : "0 2px 8px rgba(0,0,0,0.04)",
                  position: "relative", overflow: "hidden",
                }}
              >
                {pkg.popular && (
                  <div style={{ position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)", background: "var(--accent-primary)", color: "white", fontSize: "0.65rem", fontWeight: "700", padding: "4px 20px", borderRadius: "0 0 8px 8px" }}>
                    MÁS SOLICITADO
                  </div>
                )}
                <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: "100px", background: pkg.tagColor + "18", color: pkg.tagColor, fontSize: "0.68rem", fontWeight: "700", marginBottom: "16px", border: `1px solid ${pkg.tagColor}30` }}>
                  {pkg.tag}
                </span>
                <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.1rem", marginBottom: "8px" }}>{pkg.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "12px" }}>
                  <span style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "2rem", color: "var(--text-main)", letterSpacing: "-0.03em" }}>{pkg.price}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>MXN</span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "20px" }}>⏱ {pkg.duration}</p>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "20px" }}>{pkg.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {pkg.features.map((f) => (
                    <div key={f} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                      <CheckCircle size={13} color="#10B981" style={{ flexShrink: 0, marginTop: "3px" }} />
                      <span style={{ fontSize: "0.82rem", lineHeight: "1.5" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#cotizar" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  marginTop: "24px", padding: "12px",
                  background: activePackage === i ? "var(--accent-primary)" : "var(--bg-secondary)",
                  color: activePackage === i ? "white" : "var(--text-main)",
                  borderRadius: "8px", textDecoration: "none", fontWeight: "700", fontSize: "0.875rem",
                  transition: "all 200ms",
                }} id={`web-pkg-cta-${pkg.id}`}>
                  Cotizar este paquete <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-inverse)", overflow: "hidden" }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", border: "1px solid rgba(255,255,255,0.12)", marginBottom: "16px" }}>
              <div className="section-label-dot" />
              <span style={{ color: "rgba(255,255,255,0.5)" }}>Stack Tecnológico</span>
            </div>
            <h2 className="display-h3" style={{ color: "white" }}>Las herramientas que usamos. Y por qué importa.</h2>
          </div>
          
          <div style={{ padding: "20px 0" }}>
            <LogoLoop
              logos={[
                { node: <SiNextdotjs color="white" />, title: "Next.js" },
                { node: <SiReact color="white" />, title: "React" },
                { node: <SiTypescript color="white" />, title: "TypeScript" },
                { node: <SiTailwindcss color="white" />, title: "Tailwind CSS" },
                { node: <SiFramer color="white" />, title: "Framer Motion" },
                { node: <SiVercel color="white" />, title: "Vercel" },
                { node: <SiCloudflare color="white" />, title: "Cloudflare" },
                { node: <SiSanity color="white" />, title: "Sanity" },
                { node: <SiSupabase color="white" />, title: "Supabase" },
                { node: <SiPostgresql color="white" />, title: "PostgreSQL" },
              ]}
              speed={100}
              logoHeight={50}
              gap={70}
              scaleOnHover
              fadeOut={true}
              fadeOutColor="var(--bg-inverse)"
              ariaLabel="Tecnologías principales"
            />
          </div>
          
          <div style={{ marginTop: "48px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }} className="tech-info-grid">
            {[
              { t: "Performance", d: "Carga instantánea con SSG y Edge Caching global." },
              { t: "SEO Técnico", d: "Estructura de datos y metadata optimizada out-of-the-box." },
              { t: "Seguridad", d: "Sin base de datos expuesta — despliegue estático blindado." },
              { t: "Código Limpio", d: "Arquitectura modular que escala conforme crece tu negocio." },
            ].map((info) => (
              <div key={info.t} style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "16px" }}>
                <p style={{ color: "white", fontWeight: "700", fontSize: "0.85rem", marginBottom: "4px" }}>{info.t}</p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", lineHeight: "1.4" }}>{info.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-primary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ marginBottom: "40px" }}>Proyectos entregados</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="web-portfolio-grid">
            {PORTFOLIO_WEB.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border-base)", background: "white" }}>
                <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
                  <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <p style={{ fontWeight: "700", fontSize: "0.95rem", marginBottom: "4px" }}>{item.title}</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "10px" }}>{item.type}</p>
                  <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: "100px", background: "rgba(16,185,129,0.1)", color: "#10B981", fontSize: "0.72rem", fontWeight: "700" }}>
                    📊 {item.metrics}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section style={{ padding: "80px 0", background: "var(--bg-secondary)" }}>
        <div className="container-main">
          <h2 className="display-h3" style={{ textAlign: "center", marginBottom: "48px" }}>De idea a producción en 5 pasos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0", border: "1px solid var(--border-base)", borderRadius: "16px", overflow: "hidden" }} className="webdev-process-grid">
            {PROCESS.map((step, i) => (
              <div key={step.n} style={{ padding: "28px 20px", borderRight: i < PROCESS.length - 1 ? "1px solid var(--border-base)" : "none", background: "white" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <span style={{ background: "var(--accent-primary)", color: "white", width: "26px", height: "26px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.7rem", flexShrink: 0 }}>{step.n}</span>
                </div>
                <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "0.88rem", marginBottom: "8px" }}>{step.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: "1.6" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM ── */}
      <section id="cotizar" style={{ background: "var(--bg-inverse)", padding: "96px 0" }}>
        <div className="container-main" style={{ maxWidth: "780px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="section-label" style={{ justifyContent: "center", display: "inline-flex", border: "1px solid rgba(255,255,255,0.12)", marginBottom: "20px" }}>
              <div className="section-label-dot" /><span style={{ color: "rgba(255,255,255,0.5)" }}>Cotizar Proyecto Web</span>
            </div>
            <h2 className="display-h3" style={{ color: "white", marginBottom: "12px" }}>Tu proyecto. Tu precio. Tu plazo.</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: "440px", margin: "0 auto" }}>
              Completa el formulario y te enviamos una propuesta técnica con arquitectura, diseño y costos desglosados en 24 horas.
            </p>
          </div>
          <QuoteForm
            service="Desarrollo Web"
            serviceSlug="desarrollo-web"
            accentColor="#0056D2"
            darkMode={true}
            fields={{
              showQty: false,
              showFileUpload: true,
              qtyLabel: "Tipo de proyecto",
            }}
          />
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 1024px) {
          .packages-grid { grid-template-columns: 1fr !important; max-width: 480px; margin: 0 auto; }
          .tech-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .webdev-process-grid { grid-template-columns: 1fr !important; }
          .compare-banner { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .web-portfolio-grid { grid-template-columns: 1fr !important; }
          .webdev-process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
