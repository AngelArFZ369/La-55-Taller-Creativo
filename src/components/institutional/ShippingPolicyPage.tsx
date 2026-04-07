"use client";

import { Truck, MapPin, Package, ShieldCheck } from "lucide-react";

export function ShippingPolicyPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container-main" style={{ maxWidth: "800px" }}>
        
        {/* Header */}
        <header style={{ marginBottom: "80px" }}>
          <span className="label-caps" style={{ color: "var(--accent-primary)", marginBottom: "16px", letterSpacing: "0.15em" }}>
            Logística e Insumos
          </span>
          <h1 style={{ 
            fontSize: "clamp(2.5rem, 6vw, 3.5rem)", 
            fontWeight: 800, 
            letterSpacing: "-0.02em",
            marginBottom: "20px",
            color: "var(--text-main)"
          }}>
            Política de Envíos
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.6" }}>
            Actualizado al 2026. Nuestra infraestructura logística garantiza que cada pedido llegue con la integridad y precisión que tu marca exige.
          </p>
        </header>

        {/* Categories */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
          
          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <MapPin size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>Cobertura Regional</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                <strong>San Luis Río Colorado, Sonora:</strong> Contamos con servicio de entrega logística propio para empresas locales, parques industriales y dependencias gubernamentales dentro de la mancha urbana sin costo adicional en pedidos de volumen industrial.
              </p>
              <p>
                <strong>Valle de Mexicali y San Luis:</strong> Realizamos entregas programadas una vez por semana con tarifas preferenciales para los ejidos y zonas agrícolas circundantes.
              </p>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <Truck size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>Envíos Nacionales</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                Utilizamos los servicios de paquetería de mayor confianza en México (FedEx, Estafeta y RedPack) para entregas en el resto de la república.
              </p>
              <ul style={{ listStyle: "disc", paddingLeft: "24px" }}>
                <li><strong>Estándar:</strong> 4 a 6 días hábiles tras la salida del taller.</li>
                <li><strong>Express:</strong> 2 a 3 días hábiles (sujeto a disponibilidad por código postal).</li>
              </ul>
            </div>
          </section>

          <section style={{ 
            background: "var(--bg-secondary)", 
            padding: "40px", 
            borderRadius: "20px",
            border: "1px solid var(--border-base)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <Package size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>Seguridad de Empaque</h2>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              Cada orden de La 55 es empacada bajo estándares industriales para prevenir daños por humedad o manipulación brusca. Las prendas se entregan en lotes embolsados y cajas selladas con cinta de alta resistencia. En el caso de señalética, utilizamos protección de burbuja y esquineros de cartón corrugado.
            </p>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <ShieldCheck size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>Reporte de Incidencias</h2>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              Cualquier daño visible en el paquete al momento de la entrega debe ser reportado inmediatamente a la paquetería y a nuestro equipo de soporte en un plazo no mayor a 24 horas después de recibir el pedido, adjuntando evidencia fotográfica para procesar el seguro correspondiente.
            </p>
          </section>

        </div>

        {/* Back link */}
        <div style={{ marginTop: "80px", borderTop: "1px solid var(--border-base)", paddingTop: "40px", textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>¿Tienes una guía de rastreo y no sabes dónde está tu pedido?</p>
          <a href="mailto:la.55.sanluisrc@gmail.com" className="btn btn-secondary" style={{ color: "var(--accent-primary)", textDecoration: "underline" }}>
            Escríbenos a Logística
          </a>
        </div>
      </div>
    </div>
  );
}
