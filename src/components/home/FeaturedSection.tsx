"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import ShinyText from "@/components/ui/ShinyText";

export function ShowroomSection() {
  return (
    <section 
      style={{ 
        background: "white", 
        padding: "120px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative elements */}
      <div 
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(0, 86, 210, 0.05) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="container-main" style={{ position: "relative", zIndex: 1 }}>
        <div 
          style={{ 
            maxWidth: "900px", 
            margin: "0 auto", 
            textAlign: "center" 
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              gap: "8px",
              padding: "8px 20px",
              background: "rgba(0, 86, 210, 0.05)",
              borderRadius: "100px",
              color: "var(--accent-primary)",
              marginBottom: "32px",
              fontWeight: "600",
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase"
            }}
          >
            <Award size={14} fill="currentColor" />
            Experiencia La 55
          </motion.div>

          {/* Using ShinyText for the title for a premium feel */}
          <div style={{ marginBottom: "32px" }}>
            <ShinyText
              text="Showroom Industrial"
              disabled={false}
              speed={2}
              className="display-h2"
              color="#060010"
              shineColor="var(--accent-primary)"
              spread={100}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: "1.25rem",
              lineHeight: "1.7",
              color: "var(--text-muted)",
              marginBottom: "32px",
              fontWeight: "400",
              maxWidth: "800px",
              margin: "0 auto 32px"
            }}
          >
            Un espacio exclusivo diseñado para directores de marca y creativos, donde la tecnología de punta y la maestría artesanal se fusionan para dar vida a proyectos textiles de alto impacto. 
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: "1.25rem",
              lineHeight: "1.7",
              color: "var(--text-main)",
              fontWeight: "600",
              maxWidth: "750px",
              margin: "0 auto"
            }}
          >
            Agenda una sesión técnica personalizada y descubre cómo elevamos el estándar de tus uniformes y merchandising con precisión milimétrica y acabados premium.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
