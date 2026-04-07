"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, FileCheck, Truck, CreditCard } from "lucide-react";
import ShinyText from "@/components/ui/ShinyText";

const FAQ_DATA = [
  {
    category: "Pedidos y Mínimos",
    icon: <Plus size={20} />,
    questions: [
      {
        q: "¿Cuáles son las cantidades mínimas de pedido (MOQ)?",
        a: "Para servicios de Serigrafía Industrial, el mínimo es de 24 piezas por diseño. Para Bordado y Vinil Textil, el mínimo es de 12 piezas. En Impresión Digital (DTF) y Señalética, podemos trabajar desde una sola unidad, aunque el costo unitario disminuye significativamente en volumen."
      },
      {
        q: "¿Puedo solicitar una muestra física antes de mi producción industrial?",
        a: "Sí. Ofrecemos el servicio de muestra física con costo de preparación técnica. Este monto se bonifica al confirmar el pedido de producción de alto volumen. El tiempo de entrega para muestras es de 3 a 5 días hábiles."
      },
      {
        q: "¿Tienen precios especiales para distribuidores o agencias?",
        a: "Contamos con un programa Business-to-Business (B2B) con precios preferenciales para agencias de publicidad, empresas de uniformes y revendedores autorizados en la zona noroeste de México."
      }
    ]
  },
  {
    category: "Diseño y Archivos",
    icon: <FileCheck size={20} />,
    questions: [
      {
        q: "¿En qué formato debo enviar mis logotipos?",
        a: "Requerimos archivos en formato vectorial (Adobe Illustrator .AI, PDF Editable o .EPS) con todas las tipografías convertidas a curvas o contornos. Si solo cuentas con imágenes (.JPG o .PNG), nuestro equipo creativo puede realizar la vectorización con un cargo adicional."
      },
      {
        q: "¿Cómo garantizan la exactitud del color corporativo?",
        a: "Utilizamos el sistema Pantone Matching System (PMS) para la preparación de tintas en serigrafía y hilos especiales en bordado. Para impresión digital, calibramos nuestras máquinas para una fidelidad de color superior al 95% respecto a los estándares digitales."
      }
    ]
  },
  {
    category: "Envíos y Logística",
    icon: <Truck size={20} />,
    questions: [
      {
        q: "¿Cuál es el tiempo promedio de entrega?",
        a: "Nuestro tiempo estándar de producción es de 8 a 12 días hábiles tras la aprobación del diseño final y el anticipo. Para proyectos de alta urgencia ('Rush Orders'), ofrecemos servicios de 3 a 5 días con un cargo preferencial de prioridad."
      },
      {
        q: "¿Realizan envíos fuera de San Luis Río Colorado?",
        a: "Sí, realizamos envíos nacionales a todo México a través de convenios corporativos con FedEx y Estafeta. En la zona fronteriza de San Luis RC y Valle de Mexicali, contamos con servicio de entrega logística propio."
      }
    ]
  },
  {
    category: "Pagos y Facturación",
    icon: <CreditCard size={20} />,
    questions: [
      {
        q: "¿Cuáles son sus condiciones de pago?",
        a: "Solicitamos un 50% de anticipo para iniciar la orden y preparación técnica, y el 50% restante al momento de la entrega o envío del pedido. Aceptamos transferencias electrónicas, pagos con tarjeta de crédito/débito y efectivo."
      },
      {
        q: "¿Emiten facturas fiscales CFDI?",
        a: "Sí. Somos una empresa formalmente constituida. Todos nuestros precios más IVA son 100% facturables bajo las normativas actuales del SAT."
      }
    ]
  }
];

function AccordionItem({ question, answer, isOpen, onClick }: any) {
  return (
    <div 
      className="faq-item"
      style={{
        borderBottom: "1px solid var(--border-base)",
        overflow: "hidden"
      }}
    >
      <button
        onClick={onClick}
        style={{
          width: "100%",
          padding: "24px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          color: "var(--text-main)"
        }}
      >
        <span style={{ fontSize: "1.1rem", fontWeight: "600", color: isOpen ? "var(--accent-primary)" : "var(--text-main)" }}>
          {question}
        </span>
        <div style={{ color: "var(--text-muted)" }}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div style={{ 
              paddingBottom: "32px", 
              color: "var(--text-muted)", 
              lineHeight: "1.7",
              fontSize: "1rem",
              maxWidth: "800px"
            }}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>("0-0");

  return (
    <div className="faq-page-container" style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container-main" style={{ maxWidth: "1000px" }}>
        
        {/* Header */}
        <header style={{ marginBottom: "80px", textAlign: "center" }}>
          <div style={{ marginBottom: "16px" }}>
            <ShinyText 
              text="Centro de Soporte" 
              disabled={false} 
              speed={3} 
              className="label-caps" 
              color="var(--accent-primary)" 
            />
          </div>
          <h1 style={{ 
            fontSize: "clamp(2.5rem, 6vw, 4rem)", 
            fontWeight: 800, 
            letterSpacing: "-0.02em",
            marginBottom: "20px",
            color: "var(--text-main)"
          }}>
            Preguntas Frecuentes
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
            Resolvemos tus dudas sobre procesos industriales, logística y especificaciones técnicas para tus proyectos corporativos.
          </p>
        </header>

        {/* Content */}
        <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
          {FAQ_DATA.map((category, catIdx) => (
            <section key={category.category}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
                <div style={{ 
                  width: "40px", 
                  height: "40px", 
                  borderRadius: "10px", 
                  background: "var(--bg-secondary)", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: "var(--accent-primary)",
                  border: "1px solid var(--border-base)"
                }}>
                  {category.icon}
                </div>
                <h3 className="label-caps" style={{ letterSpacing: "0.1em", color: "var(--text-muted)" }}>
                  {category.category}
                </h3>
              </div>

              <div className="faq-list">
                {category.questions.map((item, qIdx) => {
                  const id = `${catIdx}-${qIdx}`;
                  return (
                    <AccordionItem 
                      key={id}
                      question={item.q}
                      answer={item.a}
                      isOpen={openIndex === id}
                      onClick={() => setOpenIndex(openIndex === id ? null : id)}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Call to Action */}
        <section style={{ 
          marginTop: "100px", 
          padding: "48px", 
          borderRadius: "24px", 
          background: "var(--bg-secondary)",
          border: "1px solid var(--border-base)",
          textAlign: "center"
        }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "16px", color: "var(--text-main)" }}>¿Aún tienes dudas?</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "32px" }}>
            Nuestro equipo técnico está listo para asesorarte en la configuración de tu proyecto.
          </p>
          <motion.a
            href="/contacto"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn btn-primary"
            style={{ display: "inline-flex", borderRadius: "12px", background: "var(--accent-primary)", color: "white", fontWeight: "700" }}
          >
            Hablar con un Experto
          </motion.a>
        </section>
      </div>

      <style jsx global>{`
        .label-caps {
          display: block;
          text-transform: uppercase;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }
      `}</style>
    </div>
  );
}
