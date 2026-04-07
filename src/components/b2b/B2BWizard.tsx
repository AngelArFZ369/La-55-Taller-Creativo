"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  FileCheck,
  ChevronRight,
  ChevronLeft,
  Search,
  CheckCircle,
  Loader2,
  MonitorSmartphone,
  PenTool,
  Shirt,
  Box,
  Palette,
  Image as ImageIcon
} from "lucide-react";
import { useWizardStore } from "@/store/wizard.store";
import { PRODUCTS } from "@/data/catalog";
import Link from "next/link";
import BorderGlow from "@/components/ui/BorderGlow";
import RotatingText from "@/components/ui/RotatingText";

// =============================================
// STEP INDICATOR
// =============================================
function StepIndicator({ current, serviceType }: { current: number; serviceType: string | null }) {
  let labels = ["Servicio", "Logotipo", "Definición", "Detalles", "Ajustes", "Contacto"];
  
  const isTextil = serviceType === "serigrafia" || serviceType === "bordado" || serviceType === "impresion";

  if (isTextil) {
    labels = ["Servicio", "Logotipo", "Prenda", "Tallas", "Logística", "Contacto"];
  } else if (serviceType === "senaletica") {
    labels = ["Servicio", "Logotipo", "Medidas", "Volumen", "Logística", "Contacto"];
  } else if (serviceType === "diseno") {
    labels = ["Servicio", "Auditoría", "Alcance", "Estilo Visual", "Tiempos", "Contacto"];
  } else if (serviceType === "web") {
    labels = ["Servicio", "Auditoría", "Alcance", "Arquitectura", "Tiempos", "Contacto"];
  }

  return (
    <div
      style={{
        background: "white",
        borderBottom: "1px solid var(--border-base)",
        padding: "24px 0",
        position: "sticky",
        top: "60px",
        zIndex: 30,
      }}
    >
      <div className="container-main" style={{ maxWidth: "800px" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {labels.map((label, i) => {
            const step = i + 1;
            const isDone = step < current;
            const isActive = step === current;

            return (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px", flex: step < 6 ? 1 : 0 }}>
                <div style={{ display: "flex", flex: 0, flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <motion.div
                    animate={{ boxShadow: isDone ? ["0px 0px 0px 0px rgba(16,185,129,0.5)", "0px 0px 0px 6px rgba(16,185,129,0)"] : "none" }}
                    transition={{ duration: 1.5, repeat: isDone ? Infinity : 0, ease: "easeInOut" }}
                    style={{
                      width: "28px", height: "28px", borderRadius: "50%",
                      border: "2px solid",
                      borderColor: isDone ? "var(--success)" : isActive ? "var(--accent-primary)" : "var(--border-base)",
                      background: isDone ? "var(--success)" : isActive ? "var(--accent-primary)" : "var(--bg-secondary)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "background 300ms, border 300ms",
                      position: "relative",
                    }}
                  >
                    {isDone ? <CheckCircle size={14} color="white" /> : <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: isActive ? "white" : "transparent" }} />}
                  </motion.div>
                  <span style={{ fontSize: "0.7rem", fontWeight: isActive ? "700" : "500", color: isActive ? "var(--accent-primary)" : "var(--text-muted)", whiteSpace: "nowrap" }}>{label}</span>
                </div>
                {step < 6 && <div style={{ flex: 1, height: "2px", marginBottom: "18px", background: isDone ? "var(--success)" : "var(--border-base)", transition: "background 300ms" }} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// =============================================
// STEP 1: SERVICE TYPE
// =============================================
function Step1ServiceType() {
  const { serviceType, setServiceType, nextStep } = useWizardStore();

  const services = [
    { id: "serigrafia", title: "Serigrafía", desc: "Tinta que resiste décadas.", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=400" },
    { id: "bordado", title: "Bordado", desc: "Relieve que comunica autoridad.", image: "https://images.unsplash.com/photo-1627855580629-688fc9abce5b?auto=format&fit=crop&q=80&w=400" },
    { id: "impresion", title: "Impresión Digital", desc: "Fotografía directa sobre prendas.", image: "https://images.unsplash.com/photo-1513346940221-6f673d962e97?auto=format&fit=crop&q=80&w=400" },
    { id: "senaletica", title: "Señalética", desc: "Orientación con identidad.", image: "https://images.unsplash.com/photo-1534080183377-2e19ba6019ea?auto=format&fit=crop&q=80&w=400" },
    { id: "diseno", title: "Diseño Gráfico", desc: "Identidad visual que vende.", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400" },
    { id: "web", title: "Desarrollo Web", desc: "Autenticidad en Ecosistemas B2B.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: "24px", textAlign: "center" }}>
        <h2 className="display-h3" style={{ marginTop: "4px" }}>¿Qué tipo de proyecto requieres?</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
        {services.map((s) => (
          <BorderGlow
            key={s.id}
            loop={serviceType === s.id}
            glowColor="210 100 50"
            colors={['#0070f3', '#00c6ff', '#0072ff']}
            borderRadius={16}
            glowIntensity={1.4}
            backgroundColor="white"
            style={{ display: "flex" }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setServiceType(s.id as any)}
              style={{
                display: "flex", flexDirection: "column",
                padding: "0", borderRadius: "16px", overflow: "hidden",
                border: "none",
                background: "white",
                textAlign: "center", cursor: "pointer", transition: "all 0.2s ease",
                width: "100%", height: "100%", position: "relative"
              }}
            >
              <div style={{ width: "100%", height: "140px", background: "var(--bg-secondary)", flexShrink: 0 }}>
                <img src={s.image} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: serviceType === s.id ? 1 : 0.8 }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", flex: 1, alignItems: "center", justifyContent: "center", padding: "20px 16px", width: "100%" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "700", fontFamily: "Space Grotesk, sans-serif", color: "var(--text-main)", marginBottom: "8px" }}>
                  {s.title}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.4" }}>
                  {s.desc}
                </p>
              </div>
              {serviceType === s.id && (
                <div style={{ position: "absolute", top: "12px", right: "12px", background: "white", borderRadius: "50%", padding: "2px", display: "flex", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
                  <CheckCircle size={22} color="var(--accent-primary)" />
                </div>
              )}
            </motion.button>
          </BorderGlow>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button onClick={nextStep} className="btn btn-primary" disabled={!serviceType} style={{ opacity: serviceType ? 1 : 0.5 }}>
          Continuar <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}

// =============================================
// STEP 2: LOGO UPLOAD
// =============================================
function Step2Logo() {
  const { logoPreview, logoName, needsDesign, setLogo, setNeedsDesign, nextStep, prevStep, serviceType } = useWizardStore();
  const isDigital = serviceType === "diseno" || serviceType === "web";

  const onDrop = useCallback(
    (files: File[]) => {
      const file = files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => setLogo(file, reader.result as string);
      reader.readAsDataURL(file);
    },
    [setLogo]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/svg+xml": [".svg"], "application/pdf": [".pdf"] },
    maxFiles: 1, disabled: needsDesign,
  });

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: "24px", textAlign: "center" }}>
        <h2 className="display-h3" style={{ marginTop: "4px" }}>
          {isDigital ? "Material Visual (Identidad base o Brief)" : "Sube el logo corporativo"}
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "32px", minHeight: "220px" }}>
        <BorderGlow
          loop={logoPreview !== null && !needsDesign}
          glowColor="210 100 50"
          colors={['#0070f3', '#00c6ff', '#0072ff']}
          borderRadius={12}
          glowIntensity={1.4}
          backgroundColor="white"
          style={{ display: "flex", flex: 1 }}
        >
          <div
            {...getRootProps()}
            style={{
              borderRadius: "12px", padding: "32px 24px", textAlign: "center", cursor: needsDesign ? "not-allowed" : "pointer",
              background: isDragActive ? "rgba(0,68,255,0.03)" : "white",
              transition: "all 300ms",
              opacity: needsDesign ? 0.4 : 1,
              width: "100%", height: "100%", border: "none",
              display: "flex", flexDirection: "column", justifyContent: "center"
            }}
          >
            <input {...getInputProps()} />
            {logoPreview && !needsDesign ? (
              <div>
                <img src={logoPreview} alt="Logo" style={{ maxHeight: "80px", maxWidth: "200px", margin: "0 auto 12px", display: "block", objectFit: "contain", borderRadius: "8px" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", color: "var(--success)" }}>
                  <FileCheck size={18} /> <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>{logoName}</span>
                </div>
              </div>
            ) : (
              <div>
                <Upload size={32} color={isDragActive ? "var(--accent-primary)" : "var(--text-muted)"} style={{ margin: "0 auto 12px" }} />
                <p style={{ fontSize: "0.95rem", fontWeight: "600" }}>{isDragActive ? "Suelta el archivo aquí" : "Arrastra formato vectorial (.AI, .PDF)"}</p>
              </div>
            )}
          </div>
        </BorderGlow>

        <BorderGlow
          loop={needsDesign}
          glowColor="210 100 50"
          colors={['#0070f3', '#00c6ff', '#0072ff']}
          borderRadius={12}
          glowIntensity={1.4}
          backgroundColor="white"
          style={{ display: "flex", flex: 1 }}
        >
          <motion.button
            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            onClick={() => setNeedsDesign(!needsDesign)}
            style={{
              display: "flex", flexDirection: "column", padding: "24px", borderRadius: "12px",
              border: "none",
              background: "white",
              cursor: "pointer", transition: "all 0.2s", justifyContent: "center", width: "100%", height: "100%"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "40px", height: "40px", background: needsDesign ? "var(--accent-primary)" : "var(--bg-secondary)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: needsDesign ? "white" : "var(--text-main)", flexShrink: 0 }}>
                <PenTool size={20} />
              </div>
              <p style={{ fontWeight: "700", color: "var(--text-main)", fontSize: "1rem", textAlign: "left" }}>¿Aún no tienes diseño visual listo?</p>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", textAlign: "left" }}>
              Necesito soporte del departamento creativo para vectorizar o crear material desde cero.
            </p>
            {needsDesign && <CheckCircle size={20} color="var(--accent-primary)" style={{ marginLeft: "auto", marginTop: "12px" }} />}
          </motion.button>
        </BorderGlow>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button>
        <button onClick={nextStep} className="btn btn-primary" disabled={!logoPreview && !needsDesign} style={{ opacity: (logoPreview || needsDesign) ? 1 : 0.5 }}>
          Continuar <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}

// =============================================
// STEP 3: PRENDA | MEDIDAS | ALCANCE
// =============================================
function Step3Dynamic() {
  const { serviceType, setProduct, selectedProduct, logoPreview, nextStep, prevStep } = useWizardStore();
  const { medidas, alcance, setField } = useWizardStore();
  const [search, setSearch] = useState("");
  
  const isTextil = serviceType === "serigrafia" || serviceType === "bordado" || serviceType === "impresion";

  if (isTextil) {
    const filtered = PRODUCTS.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()));
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <h2 className="display-h3" style={{ marginBottom: "16px", textAlign: "center" }}>Elige la prenda principal</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", border: "1px solid var(--border-base)", borderRadius: "8px", marginBottom: "16px", background: "white" }}>
          <Search size={16} color="var(--text-muted)" /><input type="search" placeholder="Buscar prenda en catálogo..." value={search} onChange={e => setSearch(e.target.value)} style={{ border: "none", outline: "none", flex: 1, fontSize: "0.9rem" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginBottom: "24px", maxHeight: "260px", overflowY: "auto", paddingRight: "4px" }}>
          {filtered.map(product => (
            <BorderGlow
              key={product.id}
              loop={selectedProduct?.id === product.id}
              glowColor="210 100 50"
              colors={['#0070f3', '#00c6ff', '#0072ff']}
              borderRadius={10}
              glowIntensity={1.4}
              backgroundColor="white"
              style={{ display: "flex" }}
            >
              <button onClick={() => setProduct(product as any)} style={{ display: "flex", gap: "12px", padding: "8px", borderRadius: "10px", border: "none", background: "white", cursor: "pointer", textAlign: "left", alignItems: "center", width: "100%", height: "100%" }}>
                <div style={{ position: "relative", width: "50px", height: "50px", borderRadius: "6px", overflow: "hidden", flexShrink: 0 }}>
                  <img src={product.images[0]} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  {logoPreview && selectedProduct?.id === product.id && <img src={logoPreview} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "24px" }} />}
                </div>
                <div style={{ flex: 1 }}><p style={{ fontWeight: "600", color: "var(--text-main)", fontSize: "0.85rem" }}>{product.name}</p><p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: "500" }}>${product.price}/pza</p></div>
                {selectedProduct?.id === product.id && <CheckCircle size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />}
              </button>
            </BorderGlow>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button><button onClick={nextStep} className="btn btn-primary" disabled={!selectedProduct} style={{ opacity: selectedProduct ? 1 : 0.5 }}>Continuar <ChevronRight size={18} /></button></div>
      </motion.div>
    );
  }

  const isSenaletica = serviceType === "senaletica";
  const isWeb = serviceType === "web";
  const fieldVal = isSenaletica ? medidas : alcance;
  const fieldKey = isSenaletica ? "medidas" : "alcance";

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      {isSenaletica ? (
        <><h2 className="display-h3" style={{ textAlign: "center", marginBottom: "8px" }}>Materiales y Medidas</h2><p style={{ color: "var(--text-muted)", margin: "0 0 16px 0", textAlign: "center", fontSize: "0.9rem" }}>Describe proporciones (ej. Letrero de 2x1m en Acrílico).</p></>
      ) : isWeb ? (
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h2 className="display-h3" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", flexWrap: "wrap", margin: "0 0 16px 0" }}>
            Lanza tu 
            <RotatingText
              texts={['Ecosistema B2B', 'Landing Page', 'Plataforma', 'E-Commerce']}
              mainClassName="bg-blue-600 px-3 py-1 text-white rounded-lg overflow-hidden relative"
              staggerFrom="last"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={2500}
            />
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Cuéntanos a quién va dirigido tu prospecto digital.</p>
        </div>
      ) : (
        <><h2 className="display-h3" style={{ textAlign: "center", marginBottom: "8px" }}>Alcance del Proyecto</h2><p style={{ color: "var(--text-muted)", margin: "0 0 16px 0", textAlign: "center", fontSize: "0.9rem" }}>Cuéntanos qué problema vamos a resolver con estrategia e identidad.</p></>
      )}
      <textarea
        placeholder="Ej: Necesitamos..."
        value={fieldVal}
        onChange={(e) => setField(fieldKey, e.target.value)}
        rows={5}
        style={{ width: "100%", padding: "16px", borderRadius: "12px", border: "1px solid var(--border-base)", minHeight: "140px", fontFamily: "Inter", fontSize: "0.95rem", outline: "none", resize: "none", marginBottom: "24px" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between" }}><button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button><button onClick={nextStep} className="btn btn-primary" disabled={fieldVal.trim().length < 5} style={{ opacity: fieldVal.trim().length >= 5 ? 1 : 0.5 }}>Continuar <ChevronRight size={18} /></button></div>
    </motion.div>
  );
}

// =============================================
// STEP 4: TALLAS | VOLUMEN | ESTILO (Plataforma)
// =============================================
function Step4Dynamic() {
  const { serviceType, sizeMatrix, setSizeMatrix, nextStep, prevStep } = useWizardStore();
  const { volumen, estilo, setField } = useWizardStore();

  const isTextil = serviceType === "serigrafia" || serviceType === "bordado" || serviceType === "impresion";

  if (isTextil) {
    const totalPcs = Object.values(sizeMatrix).reduce((s, v) => s + v, 0);
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <h2 className="display-h3" style={{ marginBottom: "16px", textAlign: "center" }}>Distribución de Tallas</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "8px", marginBottom: "24px" }}>
          {["XS", "S", "M", "L", "XL", "XXL"].map(s => (
            <div key={s} style={{ textAlign: "center" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "8px", color: "var(--text-muted)" }}>{s}</label>
              <input type="number" min="0" value={sizeMatrix[s] || 0} onChange={e => setSizeMatrix({ ...sizeMatrix, [s]: parseInt(e.target.value) || 0 })} style={{ width: "100%", padding: "10px", textAlign: "center", border: "1px solid var(--border-base)", borderRadius: "8px", outline: "var(--accent-primary)" }} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "700", display: "inline-block", background: "rgba(0,68,255,0.06)", padding: "8px 24px", borderRadius: "20px", color: "var(--accent-primary)" }}>{totalPcs} Piezas Totales</h3>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button><button onClick={nextStep} className="btn btn-primary" disabled={totalPcs < 1} style={{ opacity: totalPcs > 0 ? 1 : 0.5 }}>Continuar <ChevronRight size={18} /></button></div>
      </motion.div>
    );
  }

  let title = "";
  let opciones: string[] = [];
  let currentVal = "";
  let fieldKey: any = "estilo";

  if (serviceType === "senaletica") {
    title = "Volumen de Producción";
    opciones = ["1 a 5 Piezas", "6 a 20 Piezas", "Volumen Corporativo (+20 pzas)"];
    currentVal = volumen;
    fieldKey = "volumen";
  } else if (serviceType === "diseno") {
    title = "Estilo Visual Esperado";
    opciones = ["Corporativo & Profesional", "Moderno & Minimalista", "Creativo & Vibrante"];
    currentVal = estilo;
  } else if (serviceType === "web") {
    title = "Arquitectura de Plataforma";
    opciones = ["Landing Page (Informativa)", "E-Commerce (Ventas)", "Plataforma B2B / Interna"];
    currentVal = estilo;
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="display-h3" style={{ marginBottom: "24px", textAlign: "center" }}>{title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px", marginBottom: "32px" }}>
        {opciones.map(opt => (
          <BorderGlow 
            key={opt} 
            loop={currentVal === opt} 
            glowColor="210 100 50"
            colors={['#0070f3', '#00c6ff', '#0072ff']}
            borderRadius={12}
            glowIntensity={1.4}
            backgroundColor="white"
            style={{ display: "flex" }}
          >
            <button onClick={() => setField(fieldKey, opt)} style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", borderRadius: "12px", border: "none", background: "white", cursor: "pointer", textAlign: "left", alignItems: "center", width: "100%", height: "100%" }}>
              <span style={{ fontWeight: "600", color: "var(--text-main)", fontSize: "0.95rem" }}>{opt}</span>
              {currentVal === opt && <CheckCircle size={18} color="var(--accent-primary)" />}
            </button>
          </BorderGlow>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}><button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button><button onClick={nextStep} className="btn btn-primary" disabled={!currentVal} style={{ opacity: currentVal ? 1 : 0.5 }}>Continuar <ChevronRight size={18} /></button></div>
    </motion.div>
  );
}

// =============================================
// STEP 5: LOGISTICA / TIEMPOS
// =============================================
function Step5Dynamic() {
  const { serviceType, timeline, instalacion, setField, nextStep, prevStep } = useWizardStore();
  
  let title = "";
  let opciones: string[] = [];
  let currentVal = "";
  let fieldKey: "timeline" | "instalacion" = "timeline";

  const isTextil = serviceType === "serigrafia" || serviceType === "bordado" || serviceType === "impresion";

  if (isTextil) {
    title = "Tiempos de Producción";
    opciones = ["Urgencia (1 Semana)", "Normal (2 a 3 Semanas)", "Sin prisa estructurada"];
    currentVal = timeline;
  } else if (serviceType === "senaletica") {
    title = "Logística de Instalación";
    opciones = ["Solo Fabricación (Entrega en taller)", "Fabricación + Instalación en B.C."];
    currentVal = instalacion;
    fieldKey = "instalacion";
  } else {
    title = "Cronograma y Entregas";
    opciones = ["Alta Urgencia", "Desarrollo Programado (1 a 2 Meses)", "Proyecto a largo plazo"];
    currentVal = timeline;
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="display-h3" style={{ marginBottom: "24px", textAlign: "center" }}>{title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px", marginBottom: "32px" }}>
        {opciones.map(opt => (
          <BorderGlow 
            key={opt} 
            loop={currentVal === opt} 
            glowColor="210 100 50"
            colors={['#0070f3', '#00c6ff', '#0072ff']}
            borderRadius={12}
            glowIntensity={1.4}
            backgroundColor="white"
            style={{ display: "flex" }}
          >
            <button onClick={() => setField(fieldKey, opt)} style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", borderRadius: "12px", border: "none", background: "white", cursor: "pointer", textAlign: "left", alignItems: "center", width: "100%", height: "100%" }}>
              <span style={{ fontWeight: "600", color: "var(--text-main)", fontSize: "0.95rem" }}>{opt}</span>
              {currentVal === opt && <CheckCircle size={18} color="var(--accent-primary)" />}
            </button>
          </BorderGlow>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}><button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button><button onClick={nextStep} className="btn btn-primary" disabled={!currentVal} style={{ opacity: currentVal ? 1 : 0.5 }}>Finalizar Contacto <ChevronRight size={18} /></button></div>
    </motion.div>
  );
}

// =============================================
// STEP 6: CONTACT & SUBMIT
// =============================================
const ContactInput = ({ label, val, onChange, type = "text" }: { label: string; val: string; onChange: (v: string) => void; type?: string }) => (
  <div style={{ marginBottom: "12px" }}>
    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>{label}</label>
    <input 
      type={type} 
      value={val} 
      onChange={(e) => onChange(e.target.value)} 
      style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border-base)", outline: "none", fontSize: "0.95rem" }} 
    />
  </div>
);

function Step6Contact() {
  const { contactName, contactEmail, contactPhone, company, setContact, prevStep, submit, isSubmitting, isSuccess } = useWizardStore();

  if (isSuccess) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "20px" }}>
        <CheckCircle size={64} color="var(--success)" style={{ margin: "0 auto 16px" }} />
        <h2 className="display-h2" style={{ marginBottom: "12px" }}>¡Requerimiento Recibido!</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>Hemos recibido tu proyecto. Nuestro departamento técnico revisará la viabilidad y volúmenes para generar tu propuesta formal.</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: "24px" }}>Volver al Ecosistema</Link>
      </motion.div>
    );
  }

  const isReady = contactName.trim().length > 0 && contactPhone.trim().length > 6;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="display-h3" style={{ marginBottom: "8px", textAlign: "center" }}>Confirmemos tus datos corporativos</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "24px", textAlign: "center", fontSize: "0.9rem" }}>Recibirás una notificación por WhatsApp cuando la cotización PDF esté lista.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
        <ContactInput label="Nombre o Contacto Directo *" val={contactName} onChange={(v) => setContact({ contactName: v })} />
        <ContactInput label="Razón Social / Negocio" val={company} onChange={(v) => setContact({ company: v })} />
        <ContactInput label="WhatsApp Directo *" val={contactPhone} onChange={(v) => setContact({ contactPhone: v })} type="tel" />
        <ContactInput label="Email Corporativo" val={contactEmail} onChange={(v) => setContact({ contactEmail: v })} type="email" />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={prevStep} className="btn btn-ghost"><ChevronLeft size={16} /> Atrás</button>
        <button onClick={submit} className="btn btn-primary" disabled={!isReady || isSubmitting} style={{ background: "var(--accent-primary)", opacity: isReady ? 1 : 0.5 }}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : "Enviar a La 55"}
        </button>
      </div>
    </motion.div>
  );
}

export function B2BWizard() {
  const { currentStep, serviceType } = useWizardStore();

  const renderCurrent = () => {
    switch (currentStep) {
      case 1: return <Step1ServiceType />;
      case 2: return <Step2Logo />;
      case 3: return <Step3Dynamic />;
      case 4: return <Step4Dynamic />;
      case 5: return <Step5Dynamic />;
      case 6: return <Step6Contact />;
      default: return null;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-secondary)", display: "flex", flexDirection: "column" }}>
      <StepIndicator current={currentStep} serviceType={serviceType} />
      <div className="container-main" style={{ maxWidth: "860px", paddingTop: "40px", paddingBottom: "60px", flex: 1 }}>
        <div style={{ background: "white", padding: "40px", borderRadius: "20px", boxShadow: "0 12px 48px rgba(0,0,0,0.04)" }}>
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {renderCurrent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
