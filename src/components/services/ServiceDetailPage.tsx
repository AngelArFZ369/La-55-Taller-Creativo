"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react";
import type { SERVICES } from "@/data/catalog";

type Service = (typeof SERVICES)[0];

interface Props {
  service: Service;
}

export function ServiceDetailPage({ service }: Props) {
  const [activeTab, setActiveTab] = useState<"overview" | "calculator">("overview");
  const [units, setUnits] = useState(50);

  const pricePerUnit =
    service.id === "serigrafia"
      ? Math.max(8, 20 - units * 0.1)
      : service.id === "bordado"
      ? Math.max(18, 35 - units * 0.12)
      : service.id === "impresion-digital"
      ? Math.max(32, 55 - units * 0.08)
      : Math.max(60, 120 - units * 0.2);

  const total = pricePerUnit * units;

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Breadcrumbs */}
      <div style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border-base)", padding: "12px 0" }}>
        <div className="container-main">
          <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Inicio</Link>
            <ChevronRight size={14} color="var(--text-muted)" />
            <Link href="/servicios" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Servicios</Link>
            <ChevronRight size={14} color="var(--text-muted)" />
            <span style={{ color: "var(--text-main)", fontWeight: "500" }}>{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "100px 0 80px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${service.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(10,15,26,0.95) 0%, rgba(10,15,26,0.7) 100%)",
          }}
        />

        <div className="container-main" style={{ position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: "700px" }}
          >
            <div
              style={{
                display: "inline-block",
                fontSize: "3.5rem",
                marginBottom: "24px",
              }}
            >
              {service.icon}
            </div>
            <div className="section-label" style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }}>
              <div className="section-label-dot" />
              Servicio · {service.priceRange}
            </div>
            <h1 className="display-h1" style={{ color: "white", marginBottom: "12px" }}>
              {service.name}
            </h1>
            <p
              style={{
                fontStyle: "italic",
                color: "var(--accent-primary)",
                fontSize: "1.3rem",
                fontWeight: "600",
                marginBottom: "20px",
              }}
            >
              {service.tagline}
            </p>
            <p className="body-lg" style={{ color: "rgba(255,255,255,0.65)", marginBottom: "40px" }}>
              {service.description}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/b2b/configurador" className="btn btn-primary btn-lg" id={`${service.id}-hero-cta`}>
                Cotizar {service.name}
                <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => setActiveTab("calculator")}
                className="btn btn-ghost-white btn-lg"
              >
                Calculadora ROI
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <div
        style={{
          borderBottom: "1px solid var(--border-base)",
          background: "white",
          position: "sticky",
          top: "80px",
          zIndex: 20,
        }}
      >
        <div className="container-main">
          <div style={{ display: "flex", gap: "0" }}>
            {(["overview", "calculator"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                id={`${service.id}-tab-${tab}`}
                style={{
                  padding: "16px 24px",
                  border: "none",
                  borderBottom: activeTab === tab ? "2px solid var(--accent-primary)" : "2px solid transparent",
                  background: "none",
                  cursor: "pointer",
                  fontWeight: activeTab === tab ? "700" : "400",
                  color: activeTab === tab ? "var(--accent-primary)" : "var(--text-muted)",
                  fontSize: "0.95rem",
                  transition: "all 200ms",
                }}
              >
                {tab === "overview" ? "Descripción Técnica" : "Calculadora ROI"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="section-gap" style={{ background: "var(--bg-primary)" }}>
        <div className="container-main">
          {activeTab === "overview" ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "80px",
                alignItems: "start",
              }}
              className="service-detail-grid"
            >
              <div>
                <h2 className="display-h3" style={{ marginBottom: "24px" }}>
                  Especificaciones Técnicas
                </h2>
                <p
                  style={{
                    padding: "16px",
                    background: "var(--bg-secondary)",
                    borderRadius: "8px",
                    fontFamily: "monospace",
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    lineHeight: "1.6",
                    marginBottom: "32px",
                    borderLeft: "4px solid var(--accent-primary)",
                  }}
                >
                  {service.technologicalDetail}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {service.features.map((feat) => (
                    <div key={feat} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <CheckCircle size={20} color="var(--success)" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <p style={{ lineHeight: "1.5" }}>{feat}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="display-h3" style={{ marginBottom: "24px" }}>
                  Materiales Compatible
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
                  {service.compatible.map((mat) => (
                    <div
                      key={mat}
                      style={{
                        padding: "8px 16px",
                        background: "var(--bg-secondary)",
                        border: "1px solid var(--border-base)",
                        borderRadius: "100px",
                        fontSize: "0.85rem",
                        fontWeight: "500",
                      }}
                    >
                      {mat}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    background: "var(--bg-inverse)",
                    borderRadius: "12px",
                    padding: "28px",
                    color: "white",
                  }}
                >
                  <p className="label-caps" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>
                    Cantidad mínima
                  </p>
                  <p
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: "700",
                      fontSize: "3rem",
                      letterSpacing: "-0.03em",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {service.minQuantity}
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>piezas para producción</p>

                  <div className="divider" style={{ background: "rgba(255,255,255,0.08)", margin: "20px 0" }} />
                  <Link
                    href="/b2b/configurador"
                    className="btn btn-primary"
                    style={{ width: "100%", justifyContent: "center" }}
                    id={`${service.id}-cta-bottom`}
                  >
                    Cotizar Ahora
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* ROI Calculator */
            <div style={{ maxWidth: "640px", margin: "0 auto" }}>
              <h2 className="display-h3" style={{ marginBottom: "8px", textAlign: "center" }}>
                Calculadora de Costo
              </h2>
              <p style={{ color: "var(--text-muted)", textAlign: "center", marginBottom: "48px" }}>
                Ajusta el volumen para ver cómo escala el precio por pieza.
              </p>

              <div
                style={{
                  background: "var(--bg-secondary)",
                  borderRadius: "16px",
                  padding: "40px",
                  border: "1px solid var(--border-base)",
                }}
              >
                <div style={{ marginBottom: "32px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                    <label htmlFor="units-slider" style={{ fontWeight: "600" }}>
                      Cantidad de piezas
                    </label>
                    <span
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: "700",
                        fontSize: "1.5rem",
                        color: "var(--accent-primary)",
                      }}
                    >
                      {units} pzas
                    </span>
                  </div>
                  <input
                    type="range"
                    id="units-slider"
                    min={service.minQuantity}
                    max={1000}
                    value={units}
                    onChange={(e) => setUnits(parseInt(e.target.value))}
                    aria-label="Cantidad de piezas"
                    style={{
                      width: "100%",
                      accentColor: "var(--accent-primary)",
                      height: "6px",
                    }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    <span>{service.minQuantity} mín</span>
                    <span>1,000 máx</span>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                    marginBottom: "24px",
                  }}
                >
                  <div
                    style={{
                      background: "white",
                      borderRadius: "10px",
                      padding: "20px",
                      border: "1px solid var(--border-base)",
                      textAlign: "center",
                    }}
                  >
                    <p className="label-caps" style={{ color: "var(--text-muted)", marginBottom: "8px" }}>
                      Precio / pieza
                    </p>
                    <p
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: "700",
                        fontSize: "2rem",
                        color: "var(--text-main)",
                      }}
                    >
                      ${pricePerUnit.toFixed(2)}
                    </p>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>MXN + IVA</p>
                  </div>
                  <div
                    style={{
                      background: "var(--accent-primary)",
                      borderRadius: "10px",
                      padding: "20px",
                      textAlign: "center",
                    }}
                  >
                    <p className="label-caps" style={{ color: "rgba(255,255,255,0.7)", marginBottom: "8px" }}>
                      Total estimado
                    </p>
                    <p
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: "700",
                        fontSize: "2rem",
                        color: "white",
                      }}
                    >
                      ${total.toLocaleString("es-MX", { maximumFractionDigits: 0 })}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>MXN + IVA</p>
                  </div>
                </div>

                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", textAlign: "center", marginBottom: "20px" }}>
                  * Estimado orientativo. El precio final varía según colores, materiales y especificaciones.
                </p>

                <Link
                  href="/b2b/configurador"
                  className="btn btn-primary"
                  id={`${service.id}-calc-cta`}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Obtener cotización exacta
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .service-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
