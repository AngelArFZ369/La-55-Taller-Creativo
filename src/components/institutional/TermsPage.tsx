"use client";

import { Scale, CreditCard, PenTool, CheckCircle2 } from "lucide-react";

export function TermsPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container-main" style={{ maxWidth: "800px" }}>
        
        {/* Header */}
        <header style={{ marginBottom: "80px" }}>
          <span className="label-caps" style={{ color: "var(--accent-primary)", marginBottom: "16px", letterSpacing: "0.15em" }}>
            Marco Legal y Comercial
          </span>
          <h1 style={{ 
            fontSize: "clamp(2.5rem, 6vw, 3.5rem)", 
            fontWeight: 800, 
            letterSpacing: "-0.02em",
            marginBottom: "20px",
            color: "var(--text-main)"
          }}>
            Términos y Condiciones
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.6" }}>
            Lineamientos para la prestación de servicios industriales de artes gráficas, textiles y señalética corporativa por parte de La 55 Taller Creativo.
          </p>
        </header>

        {/* Content Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
          
          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <CreditCard size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>1. Presupuestos y Pagos</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                Todas las cotizaciones emitidas por La 55 tienen una validez de 15 días naturales, tras lo cual pueden estar sujetas a ajustes por variaciones en costos de insumos.
              </p>
              <ul style={{ listStyle: "disc", paddingLeft: "24px" }}>
                <li>Se requiere un <strong>50% de anticipo</strong> para confirmar y dar entrada a producción.</li>
                <li>El <strong>50% restante</strong> debe liquidarse al momento de la entrega o antes del envío nacional.</li>
                <li>Facturamos cada pedido bajo leyes mexicanas vigentes (Precios + IVA).</li>
              </ul>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <PenTool size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>2. Aprobación de Diseño y Archivos</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                El cliente es responsable final de revisar el <strong>Dummy Digital</strong> (Muestra digital) enviado por nuestro departamento de diseño para validación de tallas, colores, ortografía y ubicación del logotipo.
              </p>
              <p>
                Una vez autorizada la muestra digital por escrito (WhatsApp/Email/Firma física), el taller no se hace responsable por errores presentes en dicha autorización que hayan pasado desapercibidos por el cliente.
              </p>
            </div>
          </section>

          <section style={{ 
            background: "var(--bg-secondary)", 
            padding: "40px", 
            borderRadius: "20px",
            border: "1px solid var(--border-base)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <CheckCircle2 size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>3. Garantía de Calidad y Devoluciones</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                Debido al carácter 100% personalizado de nuestra producción, no se aceptan devoluciones totales o parciales por motivos externos a la calidad de fabricación.
              </p>
              <p>
                <strong>Casos con Garantía:</strong> En el caso remoto de defectos claros de fabricación (bordado desprestigiado, serigrafía agrietada a la entrega o error en el modelo de prenda), el cliente tiene un plazo de 7 días naturales para reportar y se procederá al cambio físico o reparación sin costo.
              </p>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <Scale size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>4. Jurisdicción Legal</h2>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              Cualquier controversia derivada de la prestación del servicio se someterá a los tribunales competentes de la Ciudad de San Luis Río Colorado, Sonora, renunciando expresamente a cualquier otro fuero que pudiera corresponder por razón de domicilio presente o futuro.
            </p>
          </section>

        </div>

        {/* Closing note */}
        <div style={{ marginTop: "100px", textAlign: "center", maxWidth: "600px", margin: "100px auto 0" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.6" }}>
            El uso del cotizador B2B y la confirmación de pedidos implica la aceptación total de estos términos. La 55 Taller Creativo se reserva el derecho de modificar estos términos sin previo aviso.
          </p>
        </div>
      </div>
    </div>
  );
}
