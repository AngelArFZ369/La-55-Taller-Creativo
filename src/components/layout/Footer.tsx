"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

// Inline SVG social icons (Instagram & LinkedIn not in this lucide version)
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

const FOOTER_LINKS = {
  servicios: [
    { label: "Serigrafía", href: "/servicios/serigrafia" },
    { label: "Bordado", href: "/servicios/bordado" },
    { label: "Impresión Digital", href: "/servicios/impresion-digital" },
    { label: "Señalética", href: "/servicios/senaletica" },
  ],
  empresa: [
    { label: "Nosotros", href: "/nosotros" },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Configurador B2B", href: "/b2b/configurador" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  soporte: [
    { label: "Contacto", href: "/contacto" },
    { label: "Preguntas Frecuentes", href: "/faq" },
    { label: "Política de Envíos", href: "/politicas" },
    { label: "Términos y Condiciones", href: "/terminos" },
    { label: "Política de Privacidad", href: "/privacidad" },
  ],
};

export function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: "var(--bg-inverse)",
        color: "var(--text-inverse)",
        padding: "80px 0 40px",
      }}
    >
      <div className="container-main">
        {/* Top Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "48px",
            paddingBottom: "64px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <Link 
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  position: "relative",
                  transition: "transform 200ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <img
                  src="/logo-la55.png"
                  alt="La 55 Taller Creativo"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: "700",
                  fontSize: "1.2rem",
                  color: "white",
                  letterSpacing: "-0.01em",
                }}
              >
                La 55 Taller
              </span>
            </Link>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.95rem",
                lineHeight: "1.6",
                marginBottom: "32px",
                maxWidth: "320px",
              }}
            >
              Hacer siempre y en todo lo mejor. Artes gráficas y producción textil de precisión para empresas que exigen identidad corporativa de alto impacto.
            </p>

            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: Phone, text: "(653) 209 3776", href: "tel:6532093776" },
                { icon: Mail, text: "la.55.sanluisrc@gmail.com", href: "mailto:la.55.sanluisrc@gmail.com" },
                {
                  icon: MapPin,
                  text: "San Luis Río Colorado, Sonora",
                  href: "/contacto",
                },
              ].map(({ icon: Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color 200ms",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                >
                  <Icon size={16} />
                  {text}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3
                className="label-caps"
                style={{
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: "20px",
                }}
              >
                {section === "servicios" ? "Servicios" : section === "empresa" ? "Empresa" : "Soporte"}
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        color: "rgba(255,255,255,0.6)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                        transition: "color 200ms",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>
            © 2026 La 55 Taller Creativo. Todos los derechos reservados.
          </p>

          {/* Social */}
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              { Icon: InstagramIcon, href: "https://instagram.com/la55tallercreativo", label: "Instagram" },
              { Icon: LinkedInIcon, href: "#", label: "LinkedIn" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.5)",
                  transition: "all 200ms",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
