"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, Landmark, Lock, Package, ShoppingBag, Truck } from "lucide-react";
import { useCartStore } from "@/store/cart.store";

type PaymentMethod = "spei" | "oxxo";

const PROCESSING_STEPS = [
  "Verificando disponibilidad de inventario...",
  "Asegurando tus artículos en almacén...",
  "Generando referencia de pago segura...",
  "Confirmando orden con La 55 Taller..."
];

export default function CheckoutPage() {
  const { items, total: getTotal, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("spei");
  
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    tel: "",
    company: "",
    address: "",
    suite: "",
    city: "",
    zip: "",
    country: "mx",
    state: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = getTotal();
  const envios = total > 2000 ? 0 : 150; 
  const finalTotal = total + (items.length > 0 ? envios : 0);

  const formatPhone = (val: string) => {
    const numbers = val.replace(/\D/g, "");
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3").trim();
    }
    return numbers.slice(0, 10).replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    if (name === "tel") {
      finalValue = formatPhone(value);
    }
    if (name === "zip") {
      finalValue = value.replace(/\D/g, "").slice(0, 5);
    }

    setFormData(prev => ({ ...prev, [name]: finalValue }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Email inválido";
    if (formData.name.length < 3) newErrors.name = "Nombre demasiado corto";
    if (formData.tel.length < 14) newErrors.tel = "Teléfono incompleto (10 dígitos)";
    if (formData.address.length < 5) newErrors.address = "Dirección insuficiente";
    if (formData.city.length < 2) newErrors.city = "Ciudad requerida";
    if (formData.zip.length !== 5) newErrors.zip = "CP debe ser de 5 dígitos";
    if (!formData.state) newErrors.state = "Selecciona un estado";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStepIdx(0);

    // Simulate multi-step processing
    const stepInterval = setInterval(() => {
      setStepIdx(prev => {
        if (prev >= PROCESSING_STEPS.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            clearCart();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  // Hydration safety
  if (!mounted) return <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }} />;

  if (isSuccess) {
    const orderNum = `LA55-${Math.floor(Math.random() * 90000) + 10000}`;
    return (
      <div style={{ minHeight: "100vh", paddingTop: "80px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={{ background: "white", padding: "48px", borderRadius: "24px", textAlign: "center", maxWidth: "520px", boxShadow: "0 24px 64px rgba(0,0,0,0.06)", border: "1px solid var(--border-base)" }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15, delay: 0.2 }}
            style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color: "var(--success)" }}
          >
            <CheckCircle size={40} />
          </motion.div>
          <h1 style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.8rem", marginBottom: "12px", color: "var(--text-main)" }}>
            ¡Pedido en Procesamiento!
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "32px" }}>
            Tu orden <strong style={{ color: "var(--text-main)" }}>#{orderNum}</strong> ha sido registrada. Sigue las instrucciones debajo para completar tu pago.
          </p>

          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-base)", borderRadius: "16px", padding: "24px", textAlign: "left", marginBottom: "32px" }}>
            {paymentMethod === "spei" ? (
              <>
                <h3 style={{ fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Landmark size={18} color="var(--accent-primary)" /> Transferencia Bancaria (SPEI)
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-muted)" }}>Banco:</span>
                    <span style={{ fontWeight: "600" }}>BBVA Bencomer</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-muted)" }}>Beneficiario:</span>
                    <span style={{ fontWeight: "600" }}>LA 55 TALLER CREATIVO</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-muted)" }}>CLABE:</span>
                    <span style={{ fontWeight: "700", fontFamily: "monospace", letterSpacing: "1px" }}>012 345 6789 0123 4567</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-muted)" }}>Monto:</span>
                    <span style={{ fontWeight: "700", color: "var(--accent-primary)" }}>${finalTotal.toLocaleString("es-MX")}</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 style={{ fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <ShoppingBag size={18} color="#FF6600" /> OXXO Pay
                </h3>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "12px" }}>Muestra esta referencia al cajero:</p>
                  <div style={{ background: "white", padding: "12px", border: "2px solid #FF6600", borderRadius: "8px", fontSize: "1.4rem", fontWeight: "800", fontFamily: "monospace", letterSpacing: "2px", color: "#FF6600" }}>
                    {Math.floor(Math.random() * 9000).toString().padStart(4, "0")} - {Math.floor(Math.random() * 9000).toString().padStart(4, "0")} - {Math.floor(Math.random() * 9000).toString().padStart(4, "0")}
                  </div>
                </div>
              </>
            )}
          </div>

          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "32px" }}>
            Hemos enviado una copia de estas instrucciones a <strong style={{ color: "var(--text-main)" }}>{formData.email}</strong> y vía WhatsApp.
          </p>

          <div style={{ display: "flex", gap: "12px" }}>
            <Link href="/catalogo" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>
              Tienda
            </Link>
            <button onClick={() => window.print()} className="btn btn-ghost" style={{ flex: 1 }}>
              Imprimir Ticket
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: "120px", background: "var(--bg-secondary)", textAlign: "center" }}>
        <ShoppingBag size={48} color="var(--border-base)" style={{ margin: "0 auto 24px" }} />
        <h2 className="display-h3" style={{ marginBottom: "16px" }}>Tu carrito está vacío</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "32px" }}>Agrega al menos un producto para procesar el pago.</p>
        <Link href="/catalogo" className="btn btn-primary">Ir al Catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh", background: "var(--bg-secondary)" }}>
      <div className="container-main" style={{ padding: "40px 24px" }}>
        
        {/* Step loader overlay */}
        <AnimatePresence>
          {isSubmitting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: "fixed", inset: 0, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
            >
              <div style={{ position: "relative", width: "80px", height: "80px", marginBottom: "32px" }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  style={{ width: "100%", height: "100%", borderRadius: "50%", border: "4px solid var(--border-base)", borderTopColor: "var(--accent-primary)" }}
                />
              </div>
              <motion.p
                key={stepIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: "1.1rem", fontWeight: "600", color: "var(--text-main)", fontFamily: "Space Grotesk, sans-serif" }}
              >
                {PROCESSING_STEPS[stepIdx]}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ marginBottom: "32px" }}>
          <Link href="/catalogo" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", textDecoration: "none", fontSize: "0.9rem", fontWeight: "500" }}>
            <ArrowLeft size={16} /> Volver a la tienda
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "48px", alignItems: "start" }} className="checkout-grid">
          
          {/* LEFT: FORM */}
          <form id="checkout-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* Contacto */}
            <section style={{ background: "white", padding: "32px", borderRadius: "16px", border: "1px solid var(--border-base)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--accent-primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontFamily: "Space Grotesk" }}>1</div>
                <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.2rem" }}>Información del Cliente</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Email de contacto</label>
                  <input required name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="ejemplo@empresa.com" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.email ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                  {errors.email && <span style={{ color: "var(--error)", fontSize: "0.75rem", marginTop: "4px" }}>{errors.email}</span>}
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Nombre Completo</label>
                  <input required name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="Juan Pérez" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.name ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                  {errors.name && <span style={{ color: "var(--error)", fontSize: "0.75rem", marginTop: "4px" }}>{errors.name}</span>}
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>WhatsApp</label>
                  <input required name="tel" type="tel" value={formData.tel} onChange={handleInputChange} placeholder="(XX) XXXX-XXXX" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.tel ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                  {errors.tel && <span style={{ color: "var(--error)", fontSize: "0.75rem", marginTop: "4px" }}>{errors.tel}</span>}
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Empresa (Opcional)</label>
                  <input name="company" type="text" value={formData.company} onChange={handleInputChange} placeholder="Nombre de tu negocio" style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border-base)", fontSize: "0.95rem", width: "100%", outline: "none" }} />
                </div>
              </div>
            </section>

            {/* Envío */}
            <section style={{ background: "white", padding: "32px", borderRadius: "16px", border: "1px solid var(--border-base)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--accent-primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontFamily: "Space Grotesk" }}>2</div>
                <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.2rem", display: "flex", gap: "10px", alignItems: "center" }}>
                   Dirección de Envío <Truck size={18} color="var(--text-muted)" />
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Calle y Número</label>
                  <input required name="address" type="text" value={formData.address} onChange={handleInputChange} placeholder="Blvd. Aguascalientes #123" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.address ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Referencias (Interior, Cruzamientos)</label>
                  <input name="suite" type="text" value={formData.suite} onChange={handleInputChange} placeholder="Edificio C, Local 4" style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border-base)", fontSize: "0.95rem", width: "100%", outline: "none" }} />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Ciudad</label>
                  <input required name="city" type="text" value={formData.city} onChange={handleInputChange} placeholder="Tijuana" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.city ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Código Postal</label>
                  <input required name="zip" type="text" value={formData.zip} onChange={handleInputChange} placeholder="22000" style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.zip ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", outline: "none" }} />
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>Estado / Región</label>
                  <select required name="state" value={formData.state} onChange={handleInputChange} style={{ padding: "12px 16px", borderRadius: "8px", border: `1px solid ${errors.state ? "var(--error)" : "var(--border-base)" }`, fontSize: "0.95rem", width: "100%", background: "white", outline: "none" }}>
                    <option value="">Selecciona...</option>
                    <option value="bc">Baja California</option>
                    <option value="bcs">Baja California Sur</option>
                    <option value="sonora">Sonora</option>
                    <option value="cdmx">CDMX</option>
                    <option value="jalisco">Jalisco</option>
                    <option value="other">Otros Estados</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px", display: "block" }}>País</label>
                  <select disabled style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border-base)", fontSize: "0.95rem", width: "100%", background: "#F3F4F6", color: "var(--text-muted)" }}>
                    <option value="mx">México</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Pago */}
            <section style={{ background: "white", padding: "32px", borderRadius: "16px", border: "1px solid var(--border-base)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--accent-primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontFamily: "Space Grotesk" }}>3</div>
                  <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.2rem" }}>Método de Pago</h2>
                </div>
              </div>

              {/* Selector de método */}
              <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("spei")}
                  style={{
                    flex: 1, padding: "16px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", justifyContent: "center",
                    border: paymentMethod === "spei" ? "2px solid var(--accent-primary)" : "1px solid var(--border-base)",
                    background: paymentMethod === "spei" ? "rgba(0,86,210,0.04)" : "white", cursor: "pointer", transition: "all 200ms"
                  }}
                >
                  <Landmark size={24} color={paymentMethod === "spei" ? "var(--accent-primary)" : "var(--text-muted)"} />
                  <span style={{ fontWeight: "600", fontSize: "0.9rem", color: paymentMethod === "spei" ? "var(--accent-primary)" : "var(--text-main)" }}>Transferencia SPEI</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("oxxo")}
                  style={{
                    flex: 1, padding: "16px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", justifyContent: "center",
                    border: paymentMethod === "oxxo" ? "2px solid #FF6600" : "1px solid var(--border-base)",
                    background: paymentMethod === "oxxo" ? "rgba(255,102,0,0.04)" : "white", cursor: "pointer", transition: "all 200ms"
                  }}
                >
                  <ShoppingBag size={24} color={paymentMethod === "oxxo" ? "#FF6600" : "var(--text-muted)"} />
                  <span style={{ fontWeight: "600", fontSize: "0.9rem", color: paymentMethod === "oxxo" ? "#FF6600" : "var(--text-main)" }}>OXXO Pay</span>
                </button>
              </div>

              <div style={{ padding: "20px", background: "var(--bg-secondary)", borderRadius: "12px", border: "1px dashed var(--border-base)", display: "flex", gap: "16px" }}>
                <Lock color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.6" }}>
                  {paymentMethod === "spei" 
                    ? "Al finalizar, bloquearemos tus prendas y te daremos los datos CLABE de BBVA. Tienes 60 min para transferir antes de que se libere el inventario."
                    : "Generaremos una referencia de pago que puedes liquidar en cualquier OXXO del país. La confirmación es instantánea tras el pago."
                  }
                </p>
              </div>

            </section>

            {/* Submit mobile only */}
            <div className="checkout-mobile-submit">
              <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting} style={{ width: "100%", justifyContent: "center" }}>
                {isSubmitting ? "Procesando..." : `Confirmar Pedido — $${finalTotal.toLocaleString("es-MX")}`}
              </button>
            </div>

          </form>

          {/* RIGHT: SUMMARY STICKY */}
          <aside style={{ position: "sticky", top: "100px" }}>
            <div style={{ background: "white", borderRadius: "20px", padding: "32px", border: "1px solid var(--border-base)", boxShadow: "0 12px 40px rgba(0,0,0,0.03)" }}>
              <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.2rem", marginBottom: "24px" }}>Resumen del pedido</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px", maxHeight: "300px", overflowY: "auto", paddingRight: "8px" }} className="custom-scroll">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: "flex", gap: "12px" }}>
                    <div style={{ width: "64px", height: "64px", borderRadius: "8px", overflow: "hidden", background: "var(--bg-secondary)", flexShrink: 0, position: "relative" }}>
                      <img src={item.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <span style={{ position: "absolute", top: "-5px", right: "-5px", background: "var(--text-main)", color: "white", fontSize: "0.6rem", fontWeight: "700", width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>
                        {item.quantity}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: "600", fontSize: "0.85rem", marginBottom: "2px", lineHeight: "1.3" }}>{item.name}</p>
                      <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{item.size} · {item.color}</p>
                    </div>
                    <div style={{ fontWeight: "600", fontSize: "0.9rem" }}>
                      ${(item.price * item.quantity).toLocaleString("es-MX")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="divider" style={{ margin: "20px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "0.95rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Subtotal</span>
                <span>${total.toLocaleString("es-MX")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "0.95rem" }}>
                <span style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>Envío <Package size={14} /></span>
                <span>{envios === 0 ? <span style={{ color: "var(--success)", fontWeight: "600" }}>Gratis</span> : `$${envios.toLocaleString("es-MX")}`}</span>
              </div>

              <div className="divider" style={{ margin: "20px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
                <span style={{ fontWeight: "600", fontSize: "1.1rem" }}>Total <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: "400" }}>MXN</span></span>
                <span style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: "700", fontSize: "1.8rem" }}>${finalTotal.toLocaleString("es-MX")}</span>
              </div>

              <button 
                type="submit"
                form="checkout-form"
                disabled={isSubmitting} 
                className="btn btn-primary btn-lg checkout-desktop-submit" 
                style={{ width: "100%", justifyContent: "center" }}
              >
                {isSubmitting ? "Procesando..." : "Confirmar e Ir al Pago"}
                {!isSubmitting && <ArrowRight size={18} />}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center", marginTop: "16px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                <Lock size={12} /> Procesamiento seguro de extremo a extremo
              </div>
            </div>
          </aside>
        </div>
      </div>
      <style jsx>{`
        .checkout-mobile-submit { display: none; }
        @media (max-width: 968px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
          .checkout-desktop-submit { display: none !important; }
          .checkout-mobile-submit { display: block; margin-top: 16px; }
        }
      `}</style>
    </div>
  );
}
