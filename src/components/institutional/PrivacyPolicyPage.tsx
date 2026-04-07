"use client";

import { ShieldCheck, Eye, Database, Lock } from "lucide-react";

export function PrivacyPolicyPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container-main" style={{ maxWidth: "800px" }}>
        
        {/* Header */}
        <header style={{ marginBottom: "80px" }}>
          <span className="label-caps" style={{ color: "var(--accent-primary)", marginBottom: "16px", letterSpacing: "0.15em" }}>
            Protección de Datos
          </span>
          <h1 style={{ 
            fontSize: "clamp(2.5rem, 6vw, 3.5rem)", 
            fontWeight: 800, 
            letterSpacing: "-0.02em",
            marginBottom: "20px",
            color: "var(--text-main)"
          }}>
            Política de Privacidad
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.6" }}>
            Valoramos la confianza que depositas en La 55 Taller Creativo. Este documento detalla cómo protegemos la información de tu empresa y tus activos digitales.
          </p>
        </header>

        {/* Content */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
          
          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <ShieldCheck size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>1. Información Recopilada</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                Recopilamos únicamente los datos necesarios para la prestación de nuestros servicios industriales y la facturación de los mismos:
              </p>
              <ul style={{ listStyle: "disc", paddingLeft: "24px" }}>
                <li><strong>Datos de Contacto:</strong> Nombre, correo electrónico, teléfono y dirección de entrega.</li>
                <li><strong>Activos de Diseño:</strong> Logotipos, manuales de identidad y especificaciones técnicas enviadas para producción.</li>
                <li><strong>Información Fiscal:</strong> RFC y datos de facturación para el cumplimiento de normativas fiscales mexicanas.</li>
              </ul>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <Lock size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>2. Uso y Protección de Archivos</h2>
            </div>
            <div style={{ color: "var(--text-muted)", lineHeight: "1.8", display: "grid", gap: "16px" }}>
              <p>
                Tus diseños y logotipos son propiedad intelectual exclusiva de tu empresa. En La 55, garantizamos que:
              </p>
              <ul style={{ listStyle: "disc", paddingLeft: "24px" }}>
                <li>No compartiremos ni venderemos tus archivos a terceros.</li>
                <li>Los activos se almacenan en servidores seguros con acceso restringido únicamente al personal de producción.</li>
                <li>Utilizaremos tus logotipos únicamente para la fabricación de los artículos solicitados en tus órdenes de compra.</li>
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
              <Database size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>3. Almacenamiento de Datos</h2>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              Mantenemos un historial de tus pedidos y archivos vectorizados para facilitar tus futuras reposiciones y garantizar la consistencia en la calidad de tus uniformes y señalética. Si deseas que eliminemos tu historial de archivos de nuestros servidores, puedes solicitarlo en cualquier momento.
            </p>
          </section>

          <section>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <Eye size={24} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--text-main)" }}>4. Derechos ARCO</h2>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8" }}>
              Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos personales. Para ejercer estos derechos, envía una solicitud formal a <strong>la.55.sanluisrc@gmail.com</strong> detallando tu requerimiento.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div style={{ marginTop: "100px", paddingTop: "40px", borderTop: "1px solid var(--border-base)", textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            La 55 Taller Creativo cumple con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
          </p>
        </div>
      </div>
    </div>
  );
}
