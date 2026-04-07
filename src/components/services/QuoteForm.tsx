"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Send, Upload } from "lucide-react";

interface QuoteFormProps {
  service: string;
  serviceSlug: string;
  accentColor?: string;
  darkMode?: boolean;
  fields?: {
    showQty?: boolean;
    showFileUpload?: boolean;
    qtyLabel?: string;
    qtyOptions?: string[];
  };
}

export function QuoteForm({
  service,
  serviceSlug,
  accentColor = "#0056D2",
  darkMode = true,
  fields = {},
}: QuoteFormProps) {
  const { showQty = true, showFileUpload = false, qtyLabel = "Cantidad estimada", qtyOptions = ["12–50 piezas", "50–100 piezas", "100–500 piezas", "500–1,000 piezas", "1,000+ piezas"] } = fields;

  const [form, setForm] = useState({
    nombre: "",
    empresa: "",
    whatsapp: "",
    email: "",
    qty: "",
    tecnica: service,
    descripcion: "",
    urgencia: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const bg = darkMode ? "rgba(255,255,255,0.04)" : "white";
  const border = darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid var(--border-base)";
  const textMain = darkMode ? "white" : "var(--text-main)";
  const textMuted = darkMode ? "rgba(255,255,255,0.45)" : "var(--text-muted)";
  const inputBg = darkMode ? "rgba(255,255,255,0.06)" : "var(--bg-secondary)";
  const inputBorder = darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid var(--border-base)";
  const inputColor = darkMode ? "white" : "var(--text-main)";

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nombre.trim()) e.nombre = "Requerido";
    if (!form.whatsapp.trim()) e.whatsapp = "Requerido";
    if (form.whatsapp && !/^\+?[\d\s\-()]{8,}$/.test(form.whatsapp)) e.whatsapp = "Número inválido";
    if (!form.descripcion.trim()) e.descripcion = "Cuéntanos qué necesitas";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) { setErrors(validation); return; }
    setErrors({});
    setIsSubmitting(true);

    // Prepare WhatsApp message as fallback while backend is not connected
    const msg = encodeURIComponent(
      `*Nueva cotización — ${service}*\n\n` +
      `👤 *Nombre:* ${form.nombre}\n` +
      `🏢 *Empresa:* ${form.empresa || "No especificado"}\n` +
      `📱 *WhatsApp:* ${form.whatsapp}\n` +
      `📧 *Email:* ${form.email || "No especificado"}\n` +
      (showQty ? `📦 *Cantidad:* ${form.qty || "No especificado"}\n` : "") +
      `⚡ *Urgencia:* ${form.urgencia || "Sin definir"}\n\n` +
      `📝 *Descripción:*\n${form.descripcion}`
    );

    // Simulate async send + open WhatsApp as delivery channel
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setIsSent(true);

    // Open WhatsApp with pre-filled message after 500ms
    setTimeout(() => {
      window.open(`https://wa.me/526641234567?text=${msg}`, "_blank");
    }, 500);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    background: inputBg,
    border: inputBorder,
    borderRadius: "8px",
    color: inputColor,
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 200ms",
    fontFamily: "Inter, sans-serif",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: "600",
    color: textMuted,
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  if (isSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: bg, border, borderRadius: "20px", padding: "64px 40px",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.1 }}
          style={{
            width: "72px", height: "72px",
            background: "rgba(16,185,129,0.15)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px",
            border: "2px solid #10B981",
          }}
        >
          <CheckCircle size={32} color="#10B981" />
        </motion.div>
        <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.4rem", color: textMain, marginBottom: "12px" }}>
          ¡Solicitud enviada!
        </h3>
        <p style={{ color: textMuted, fontSize: "0.9rem", lineHeight: "1.7", marginBottom: "24px", maxWidth: "360px", margin: "0 auto 24px" }}>
          Recibimos tu solicitud de cotización para <strong style={{ color: textMain }}>{service}</strong>. Te contactamos por WhatsApp en menos de 24 horas hábiles con una propuesta técnica detallada.
        </p>
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
          {["Respuesta en 24h", "Cotización sin costo", "Sin compromiso"].map((badge) => (
            <span key={badge} style={{
              padding: "4px 12px", borderRadius: "100px",
              background: "rgba(16,185,129,0.1)",
              color: "#10B981",
              fontSize: "0.75rem", fontWeight: "600",
            }}>✓ {badge}</span>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <div style={{ background: bg, border, borderRadius: "20px", padding: "40px" }}>
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
          <Send size={18} color={accentColor} />
          <h3 style={{ fontFamily: "Space Grotesk", fontWeight: "700", fontSize: "1.2rem", color: textMain }}>
            Solicitar cotización
          </h3>
        </div>
        <p style={{ fontSize: "0.875rem", color: textMuted }}>
          Completa el formulario y te enviamos una propuesta técnica en menos de 24h.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="form-two-col">
          {/* Nombre */}
          <div>
            <label htmlFor={`${serviceSlug}-nombre`} style={labelStyle}>Nombre *</label>
            <input
              id={`${serviceSlug}-nombre`}
              type="text"
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              style={{ ...inputStyle, borderColor: errors.nombre ? "#EF4444" : undefined }}
              autoComplete="name"
            />
            {errors.nombre && <p style={{ color: "#EF4444", fontSize: "0.75rem", marginTop: "4px" }}>{errors.nombre}</p>}
          </div>

          {/* Empresa */}
          <div>
            <label htmlFor={`${serviceSlug}-empresa`} style={labelStyle}>Empresa / Marca</label>
            <input
              id={`${serviceSlug}-empresa`}
              type="text"
              placeholder="Nombre de tu empresa"
              value={form.empresa}
              onChange={(e) => setForm({ ...form, empresa: e.target.value })}
              style={inputStyle}
              autoComplete="organization"
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="form-two-col">
          {/* WhatsApp */}
          <div>
            <label htmlFor={`${serviceSlug}-whatsapp`} style={labelStyle}>WhatsApp *</label>
            <input
              id={`${serviceSlug}-whatsapp`}
              type="tel"
              placeholder="+52 664 123 4567"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              style={{ ...inputStyle, borderColor: errors.whatsapp ? "#EF4444" : undefined }}
              autoComplete="tel"
            />
            {errors.whatsapp && <p style={{ color: "#EF4444", fontSize: "0.75rem", marginTop: "4px" }}>{errors.whatsapp}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor={`${serviceSlug}-email`} style={labelStyle}>Email <span style={{ opacity: 0.5, fontWeight: "400", textTransform: "none" }}>(opcional)</span></label>
            <input
              id={`${serviceSlug}-email`}
              type="email"
              placeholder="tu@empresa.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
              autoComplete="email"
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: showQty ? "1fr 1fr" : "1fr", gap: "16px", marginBottom: "16px" }} className="form-two-col">
          {/* Servicio */}
          <div>
            <label htmlFor={`${serviceSlug}-tecnica`} style={labelStyle}>Servicio</label>
            <select
              id={`${serviceSlug}-tecnica`}
              value={form.tecnica}
              onChange={(e) => setForm({ ...form, tecnica: e.target.value })}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              <option value={service}>{service}</option>
              <option value="Serigrafía Industrial">Serigrafía Industrial</option>
              <option value="Bordado Computarizado">Bordado Computarizado</option>
              <option value="Impresión Digital DTF">Impresión Digital DTF</option>
              <option value="Sublimación">Sublimación</option>
              <option value="Señalética Corporativa">Señalética Corporativa</option>
              <option value="Diseño Gráfico">Diseño Gráfico</option>
              <option value="Desarrollo Web">Desarrollo Web</option>
              <option value="Combinación de servicios">Combinación de servicios</option>
            </select>
          </div>

          {showQty && (
            <div>
              <label htmlFor={`${serviceSlug}-qty`} style={labelStyle}>{qtyLabel}</label>
              <select
                id={`${serviceSlug}-qty`}
                value={form.qty}
                onChange={(e) => setForm({ ...form, qty: e.target.value })}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="">Seleccionar...</option>
                {qtyOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          )}
        </div>

        {/* Urgencia */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ ...labelStyle, display: "block", marginBottom: "10px" }}>
            Urgencia del proyecto
          </label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["Esta semana", "Este mes", "Sin prisa", "Fecha específica"].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setForm({ ...form, urgencia: u })}
                id={`${serviceSlug}-urgencia-${u.replace(/\s/g, "-").toLowerCase()}`}
                style={{
                  padding: "7px 14px",
                  borderRadius: "100px",
                  border: `1px solid ${form.urgencia === u ? accentColor : (darkMode ? "rgba(255,255,255,0.12)" : "var(--border-base)")}`,
                  background: form.urgencia === u ? accentColor : "transparent",
                  color: form.urgencia === u ? "white" : textMuted,
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 150ms",
                }}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Descripción */}
        <div style={{ marginBottom: "24px" }}>
          <label htmlFor={`${serviceSlug}-descripcion`} style={labelStyle}>
            Descripción del proyecto *
          </label>
          <textarea
            id={`${serviceSlug}-descripcion`}
            placeholder={`Cuéntanos qué necesitas: tipo de prenda, diseño, colores, fechas de entrega, cualquier detalle que tengas...`}
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            rows={4}
            style={{
              ...inputStyle,
              resize: "vertical",
              minHeight: "100px",
              borderColor: errors.descripcion ? "#EF4444" : undefined,
            }}
          />
          {errors.descripcion && <p style={{ color: "#EF4444", fontSize: "0.75rem", marginTop: "4px" }}>{errors.descripcion}</p>}
        </div>

        {showFileUpload && (
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Arte / Referencia <span style={{ opacity: 0.5, fontWeight: "400", textTransform: "none" }}>(opcional)</span></label>
            <div style={{
              border: `2px dashed ${darkMode ? "rgba(255,255,255,0.12)" : "var(--border-base)"}`,
              borderRadius: "10px",
              padding: "24px",
              textAlign: "center",
              cursor: "pointer",
            }}>
              <Upload size={20} color={textMuted} style={{ margin: "0 auto 8px" }} />
              <p style={{ color: textMuted, fontSize: "0.85rem" }}>
                Arrastra tu archivo o <span style={{ color: accentColor, fontWeight: "600" }}>selecciona uno</span>
              </p>
              <p style={{ color: textMuted, fontSize: "0.75rem", marginTop: "4px" }}>
                AI, EPS, PDF, PNG · Máx. 20MB
              </p>
            </div>
          </div>
        )}

        <motion.button
          type="submit"
          id={`${serviceSlug}-submit`}
          disabled={isSubmitting}
          whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          style={{
            width: "100%",
            padding: "16px",
            background: isSubmitting ? "rgba(0,86,210,0.6)" : accentColor,
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: "700",
            fontSize: "1rem",
            cursor: isSubmitting ? "wait" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "background 200ms",
          }}
          aria-label="Enviar solicitud de cotización"
        >
          <AnimatePresence mode="wait">
            {isSubmitting ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.4)",
                  borderTopColor: "white", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }} />
                Enviando cotización...
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                Enviar solicitud de cotización
                <ArrowRight size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <p style={{ textAlign: "center", color: textMuted, fontSize: "0.75rem", marginTop: "12px" }}>
          🔒 Tus datos son privados · Solo los usa el equipo de La 55 para contactarte
        </p>
      </form>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 640px) {
          .form-two-col { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder, select { color: rgba(255,255,255,0.3); }
        input:focus, textarea:focus, select:focus { outline: none; border-color: ${accentColor} !important; }
      `}</style>
    </div>
  );
}
