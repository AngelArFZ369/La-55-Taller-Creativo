"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import FuzzyText from "@/components/ui/FuzzyText";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg-inverse)",
        paddingTop: "80px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Thread SVG animation */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <svg
          viewBox="0 0 1440 800"
          style={{ width: "100%", height: "100%", opacity: 0.15 }}
          aria-hidden="true"
        >
          <path
            d="M 200 100 Q 400 200 600 100 Q 800 0 1000 150 Q 1200 300 1400 200"
            stroke="rgba(0,86,210,0.8)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            style={{
              animation: "drawLine 3s ease-in-out forwards",
            }}
          />
          <path
            d="M 100 400 Q 300 300 500 450 Q 700 600 900 400 Q 1100 200 1300 500"
            stroke="rgba(0,86,210,0.5)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            style={{
              animation: "drawLine 4s ease-in-out 0.5s forwards",
            }}
          />
        </svg>
      </div>

      <div className="container-main" style={{ textAlign: "center", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Big 404 */}
          <div style={{ marginBottom: "-40px" }} aria-hidden="true">
            <FuzzyText 
              baseIntensity={0.2} 
              hoverIntensity={0.5} 
              enableHover 
              fontSize="clamp(8rem, 20vw, 18rem)"
              fontFamily="Space Grotesk, sans-serif"
              color="rgba(255,255,255,0.05)"
              fontWeight={700}
            >
              404
            </FuzzyText>
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: "3rem", marginBottom: "24px" }}>🧵</div>
            <h1
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontWeight: "700",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                color: "white",
                letterSpacing: "-0.03em",
                marginBottom: "16px",
              }}
            >
              Coordenadas perdidas en el taller.
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: "1.1rem",
                marginBottom: "48px",
                maxWidth: "440px",
                margin: "0 auto 48px",
                lineHeight: "1.6",
              }}
            >
              Este hilo se rompió. La página que buscas no existe o fue reubicada en el taller.
            </p>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/" className="btn btn-primary btn-lg" id="404-home">
                <Home size={18} />
                Volver al Inicio
              </Link>
              <Link href="/catalogo" className="btn btn-ghost-white btn-lg" id="404-catalog">
                Explorar Catálogo
                <ArrowLeft size={18} style={{ transform: "rotate(180deg)" }} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
