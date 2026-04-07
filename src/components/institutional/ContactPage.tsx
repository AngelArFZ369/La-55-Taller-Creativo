"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Globe } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaGlobe, FaWhatsapp } from "react-icons/fa6";
import { useQuoteStore } from "@/store/quotes.store";
import ShinyText from "@/components/ui/ShinyText";
import BorderGlow from "@/components/ui/BorderGlow";

// Sub-component for individual contact cards with "Magnetic" effect
function ContactCard({ icon: Icon, title, value, href }: any) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const Content = (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="contact-card-container"
    >
      <div className="contact-card-inner">
        <div className="contact-icon-wrapper">
          <Icon size={22} strokeWidth={1.5} />
        </div>
        <div className="contact-card-text">
          <span className="contact-card-label">{title}</span>
          <span className="contact-card-value">{value}</span>
        </div>
      </div>
    </motion.div>
  );

  return href ? (
    <a 
      href={href} 
      style={{ textDecoration: "none" }} 
      target={href.startsWith("http") ? "_blank" : undefined} 
      rel="noopener noreferrer"
    >
      {Content}
    </a>
  ) : (
    Content
  );
}

// Main Page Component
export function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", message: ""
  });
  const [sent, setSent] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Background mouse tracker
  const bgX = useMotionValue(0);
  const bgY = useMotionValue(0);
  const springX = useSpring(bgX, { stiffness: 50, damping: 20 });
  const springY = useSpring(bgY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      bgX.set(e.clientX);
      bgY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [bgX, bgY]);

  const { addQuote } = useQuoteStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Map contact service to store's serviceType
    const serviceMapping: Record<string, any> = {
      serigrafia: "serigrafia",
      bordado: "bordado",
      dtf: "impresion",
      branding: "diseno",
      marketing: "estrategia",
      otros: "consultoria"
    };

    // Prepare lead data
    const leadData = {
      serviceType: serviceMapping[form.service] || "diseno",
      contact: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: "Lead General",
      },
      details: {
        notes: form.message || "Interesado en cotización general.",
        needsDesign: form.service === "branding",
        timeline: "Inmediato / Contactar",
      },
      assets: {
        logoPreview: null,
        logoName: "Registro vía Lead Gen",
      }
    };

    try {
      addQuote(leadData);
      await new Promise((r) => setTimeout(r, 800));
      setSent(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Error al procesar la solicitud. Por favor intenta de nuevo.");
    }
  };

  return (
    <div ref={containerRef} style={{ 
      background: "#060606", 
      color: "white", 
      height: "100vh", 
      position: "relative", 
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      paddingTop: "80px" // Framing for the header
    }} className="contact-page-root">
      {/* Background Glow Effect */}
      <motion.div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          background: useTransform(
            [springX, springY],
            ([x, y]) => `radial-gradient(800px circle at ${x}px ${y}px, rgba(0, 86, 210, 0.1), transparent 80%)`
          ),
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <div className="container-main">
          <div className="layout-grid-fullscreen">
            {/* Left Column: Hero + Info */}
            <div className="info-column-fullscreen">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <div className="badge-industrial">
                    <span className="badge-dot" />
                    SAN LUIS COLORADO
                  </div>
                  <div className="social-links-compact">
                    <div className="social-icons">
                      <a href="https://instagram.com/la55tallercreativo" target="_blank" rel="noopener" className="social-btn-small"><FaInstagram size={14} /></a>
                      <a href="#" className="social-btn-small"><FaLinkedinIn size={14} /></a>
                      <a href="#" className="social-btn-small"><FaGlobe size={14} /></a>
                    </div>
                  </div>
                </div>

                <h1 className="hero-title-compact" style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "16px" }}>
                  <ShinyText 
                    text="Punto de Contacto" 
                    speed={3} 
                    color="rgba(255,255,255,1)" 
                    shineColor="rgba(255,255,255,0.4)" 
                  />
                  <ShinyText 
                    text="San Luis Río C." 
                    speed={3} 
                    color="#2D79FF" 
                    shineColor="#ffffff"
                    spread={90}
                  />
                </h1>
                <p className="hero-subtitle-compact" style={{ marginBottom: "20px", fontSize: "0.85rem" }}>
                  Producción textil y branding con rigor técnico desde Sonora.
                </p>

                <div className="cards-stack-compact">
                  <ContactCard 
                    icon={Phone} 
                    title="Teléfono Directo" 
                    value="(653) 209 3776" 
                    href="tel:6532093776" 
                  />
                  <ContactCard 
                    icon={Mail} 
                    title="Email Negocios" 
                    value="la.55.sanluisrc@gmail.com" 
                    href="mailto:la.55.sanluisrc@gmail.com" 
                  />
                  <ContactCard 
                    icon={MapPin} 
                    title="Planta Central" 
                    value="Av. Kino y 33 Local #4" 
                    href="https://maps.google.com/?q=Av.+Kino+y+33+Local+4,+San+Luis+Río+Colorado" 
                  />
                </div>

                {/* Interactive Map Component */}
                <motion.div 
                  className="interactive-map-container"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  style={{ marginTop: "16px" }}
                >
                  <iframe 
                    src="https://maps.google.com/maps?width=100%25&height=600&hl=es&q=Av.%20Kino%20y%2033%20Local%20%234,%20San%20Luis%20R%C3%ADo%20Colorado+(La%2055%20Taller)&t=&z=16&ie=UTF8&iwloc=B&output=embed" 
                    width="100%" 
                    height="240" 
                    style={{ border: 0, borderRadius: "16px" }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Technical Quote Form */}
            <div className="form-column-fullscreen">
              {sent ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="success-box-compact"
                >
                  <div className="success-icon-small">✓</div>
                  <h3>Solicitud Recibida</h3>
                  <p>Un gerente de producción revisará los detalles y te contactará pronto.</p>
                  <button onClick={() => setSent(false)} className="btn-retry-small">Solicitar otra cotización</button>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-form-card-compact"
                >
                  <div className="form-header-compact">
                    <h3>Panel de Cotización Directa</h3>
                    <p>Captura los detalles técnicos para agilizar tu proyecto.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="premium-form-compact">
                    {/* Row 1: Identity */}
                    <div className="input-group-row-compact">
                      <div className="input-wrap">
                        <input 
                          type="text" 
                          required 
                          placeholder="Tu Nombre / Empresa" 
                          value={form.name}
                          onChange={e => setForm({...form, name: e.target.value})}
                        />
                        <div className="input-bar" />
                      </div>
                      <div className="input-wrap">
                        <input 
                          type="email" 
                          required 
                          placeholder="Email Corporativo" 
                          value={form.email}
                          onChange={e => setForm({...form, email: e.target.value})}
                        />
                        <div className="input-bar" />
                      </div>
                    </div>

                    {/* Row 2: Contact & Service */}
                    <div className="input-group-row-compact">
                      <div className="input-wrap">
                        <input 
                          type="tel" 
                          required 
                          placeholder="Teléfono de Contacto" 
                          value={form.phone}
                          onChange={e => setForm({...form, phone: e.target.value})}
                        />
                        <div className="input-bar" />
                      </div>
                      <div className="input-wrap">
                        <select 
                          required
                          value={form.service}
                          onChange={e => setForm({...form, service: e.target.value})}
                        >
                          <option value="">Servicio de Interés</option>
                          <option value="serigrafia">Serigrafía Textil</option>
                          <option value="bordado">Bordado Industrial</option>
                          <option value="dtf">DTF Premium</option>
                          <option value="branding">Branding & Estrategia</option>
                          <option value="otros">Otros Requerimientos</option>
                        </select>
                        <div className="input-bar" />
                      </div>
                    </div>

                    <div className="input-wrap full">
                      <textarea 
                        placeholder="¿En qué podemos ayudarte? (Opcional)"
                        rows={3}
                        value={form.message}
                        onChange={e => setForm({...form, message: e.target.value})}
                      />
                      <div className="input-bar" />
                    </div>

                    <div className="form-actions-compact">
                      <button type="submit" className="submit-btn-premium-compact" style={{ width: "100%", marginTop: "10px" }}>
                        <span>SOLICITAR CONTACTO</span>
                        <Send size={16} />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float with BorderGlow */}
      <div className="whatsapp-fixed-container">
        <BorderGlow
          edgeSensitivity={30}
          glowColor="142 70 45" // WhatsApp Green base
          backgroundColor="#060606"
          borderRadius={100}
          glowRadius={60}
          glowIntensity={1.8}
          coneSpread={30}
          loop={true}
          colors={['#25D366', '#128C7E', '#075E54']}
        >
          <motion.a
            href="https://wa.me/526532093776"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-minimal"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ borderRadius: "100px" }}
          >
            <FaWhatsapp size={22} style={{ color: "#25D366" }} />
            <span>WhatsApp</span>
          </motion.a>
        </BorderGlow>
      </div>
      <style jsx global>{`
        .layout-grid-fullscreen {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 40px;
          height: 100%;
          align-items: center;
        }

        .hero-title-compact {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 12px;
        }

        .hero-subtitle-compact {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.5);
          max-width: 400px;
          line-height: 1.5;
          margin-bottom: 24px;
        }

        .cards-stack-compact {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }

        .contact-card-inner {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 16px 20px;
          border-radius: 16px;
          display: flex;
          gap: 16px;
          align-items: center;
          transition: all 0.3s ease;
        }

        .contact-card-inner:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(0, 112, 243, 0.3);
        }

        .contact-icon-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: rgba(0, 112, 243, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0070f3;
        }

        .contact-card-label {
          font-size: 0.65rem;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .contact-card-value {
          font-weight: 600;
          font-size: 1rem;
          color: #fff;
        }

        .glass-form-card-compact {
          background: rgba(255, 255, 255, 0.01);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 40px;
          border-radius: 24px;
          box-shadow: 0 40px 100px rgba(0,0,0,0.4);
        }

        .form-header-compact {
          margin-bottom: 32px;
        }

        .form-header-compact h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .form-header-compact p {
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.9rem;
        }

        .premium-form-compact {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group-row-compact {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .input-group-row-triple {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
        }

        .input-wrap input, 
        .input-wrap select, 
        .input-wrap textarea {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 10px 0;
          color: white;
          font-size: 0.95rem;
          outline: none;
        }

        .input-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 1.5px;
          width: 0;
          background: #0070f3;
          transition: 0.4s ease;
        }

        .input-wrap input:focus ~ .input-bar,
        .input-wrap select:focus ~ .input-bar,
        .input-wrap textarea:focus ~ .input-bar {
          width: 100%;
        }

        /* Estilo para la lista de opciones (dropdown) */
        select option {
          background-color: #000;
          color: #fff;
          padding: 10px;
        }

        .form-actions-compact {
          display: flex;
          gap: 16px;
          align-items: stretch;
          margin-top: 10px;
        }

        .upload-art-btn {
          flex: 0.8;
          background: rgba(255, 255, 255, 0.03);
          border: 1px dashed rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
          cursor: pointer;
          transition: 0.3s;
        }

        .upload-art-btn:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: #0070f3;
          color: #fff;
        }

        .submit-btn-premium-compact {
          background: #fff;
          color: #000;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: 0.3s;
        }

        .submit-btn-premium-compact:hover {
          background: #0070f3;
          color: #fff;
          transform: translateY(-2px);
        }

        .success-box-compact {
          text-align: center;
          padding: 60px 20px;
        }

        .success-icon-small {
          width: 60px;
          height: 60px;
          background: #00ff80;
          color: #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          font-size: 1.5rem;
          font-weight: 800;
        }

        .whatsapp-fixed-container {
          position: fixed;
          bottom: 32px;
          right: 32px;
          z-index: 100;
        }

        .whatsapp-minimal {
          background: rgba(37, 211, 102, 0.1);
          backdrop-filter: blur(12px);
          padding: 12px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          font-size: 0.95rem;
          font-weight: 700;
          text-decoration: none;
          transition: 0.3s ease;
        }

        .whatsapp-minimal:hover {
          background: rgba(37, 211, 102, 0.25);
          border-color: rgba(37, 211, 102, 0.5);
          box-shadow: 0 15px 50px rgba(37, 211, 102, 0.4);
        }

        .badge-industrial {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          background: rgba(0, 112, 243, 0.1);
          border: 1px solid rgba(0, 112, 243, 0.2);
          border-radius: 100px;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: #0070f3;
        }

        .badge-dot {
          width: 5px;
          height: 5px;
          background: #0070f3;
          border-radius: 50%;
        }

        .text-gradient {
          background: linear-gradient(to right, #fff, rgba(255,255,255,0.4));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .social-icons {
          display: flex;
          gap: 12px;
        }

        .social-btn-small {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.03);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: 0.3s;
        }

        .social-btn-small:hover {
          background: #0070f3;
          border-color: #0070f3;
        }

        .interactive-map-container {
          margin-top: 20px;
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .interactive-map-container iframe {
          filter: invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1);
          transition: 0.4s ease;
          pointer-events: auto;
        }

        .interactive-map-container:hover iframe {
          filter: invert(0%) hue-rotate(0deg) brightness(1) contrast(1);
        }

        .map-overlay-glass {
          display: none;
        }

        @media (max-width: 1024px) {
          .contact-page-root {
            height: auto !important;
            overflow: visible !important;
            padding: 120px 0 60px;
          }
          .layout-grid-fullscreen {
            grid-template-columns: 1fr;
            height: auto;
            gap: 60px;
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}
