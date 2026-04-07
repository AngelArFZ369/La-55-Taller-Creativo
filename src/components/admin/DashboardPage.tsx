"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCatalogStore } from "@/store/catalog.store";
import { useQuoteStore } from "@/store/quotes.store";
import { Product } from "@/data/catalog";
import { Plus, Edit2, Trash2, X, Save, Search, ArrowLeft, LayoutGrid, Filter, Inbox, Check, Eye } from "lucide-react";
import Link from "next/link";

function generateSlug(str: string) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
}

export default function DashboardPage() {
  const { products, categories, brands, addProduct, updateProduct, deleteProduct, resetToDefault, addCategory, removeCategory, addBrand, removeBrand } = useCatalogStore();
  const { quotes, updateQuoteStatus, deleteQuote } = useQuoteStore();
  
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"productos" | "filtros" | "b2b">("productos");

  // Product CRUD state
  const [search, setSearch] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "", brand: "La 55", material: "Algodón", price: 0, originalPrice: 0, 
    category: "Polos", subcategory: "Básico", tags: [], description: "", features: [], images: [],
    colors: [], sizes: ["S", "M", "L"], isNew: false, isBestseller: false
  });
  const [tempImage, setTempImage] = useState("");
  const [tempFeature, setTempFeature] = useState("");

  // Filters state
  const [newCategory, setNewCategory] = useState("");
  const [newBrand, setNewBrand] = useState("");

  // Quotes state
  const [viewQuoteId, setViewQuoteId] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // PRODUCT LOGIC
  const handleOpenNew = () => {
    setEditingId(null);
    setFormData({
      name: "", brand: "La 55", material: "", price: 0, originalPrice: 0, 
      category: categories[0] || "Polos", subcategory: "", tags: [], description: "", features: [], images: [],
      colors: [], sizes: ["S", "M", "L", "XL"], isNew: true, isBestseller: false
    });
    setTempImage("");
    setTempFeature("");
    setModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({ ...product });
    setTempImage("");
    setTempFeature("");
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || formData.price === undefined || formData.images?.length === 0) {
      alert("Comienza por llenar el nombre, el precio base y asegúrate de añadir al menos 1 imagen.");
      return;
    }

    if (editingId) {
      updateProduct(editingId, formData);
    } else {
      const newId = generateSlug(formData.name || "") + "-" + Date.now().toString().slice(-4);
      addProduct({
        ...formData,
        id: newId,
        slug: newId,
      } as Product);
    }
    setModalOpen(false);
  };

  const filtered = products.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search));

  const InputRow = ({ label, children }: any) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "16px" }}>
      <label style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-muted)" }}>{label}</label>
      {children}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-secondary)" }}>
      {/* Top Navbar */}
      <header style={{ background: "var(--bg-inverse)", padding: "20px 0", color: "white" }}>
        <div className="container-main" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.7)" }}><ArrowLeft size={20} /></Link>
            <h1 style={{ fontFamily: "Space Grotesk", fontSize: "1.4rem", fontWeight: "700" }}>La 55 · Admin Panel</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button className="btn btn-ghost-white" onClick={resetToDefault} style={{ fontSize: "0.75rem", padding: "6px 10px" }} title="Reiniciar base de datos a los Demos iniciales">
               Reset DB
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div style={{ background: "white", borderBottom: "1px solid var(--border-base)" }}>
        <div className="container-main" style={{ display: "flex", gap: "32px", overflowX: "auto" }}>
          <button 
            onClick={() => setActiveTab("productos")}
            style={{ padding: "16px 0", background: "none", border: "none", borderBottom: activeTab === "productos" ? "2px solid var(--accent-primary)" : "2px solid transparent", color: activeTab === "productos" ? "var(--text-main)" : "var(--text-muted)", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
          >
            <LayoutGrid size={18} /> Catálogo de Productos
          </button>
          <button 
            onClick={() => setActiveTab("filtros")}
            style={{ padding: "16px 0", background: "none", border: "none", borderBottom: activeTab === "filtros" ? "2px solid var(--accent-primary)" : "2px solid transparent", color: activeTab === "filtros" ? "var(--text-main)" : "var(--text-muted)", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Filter size={18} /> Gestión de Filtros
          </button>
          <button 
            onClick={() => setActiveTab("b2b")}
            style={{ padding: "16px 0", background: "none", border: "none", borderBottom: activeTab === "b2b" ? "2px solid var(--accent-primary)" : "2px solid transparent", color: activeTab === "b2b" ? "var(--text-main)" : "var(--text-muted)", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", position: "relative" }}
          >
            <Inbox size={18} /> Bandeja B2B
            {quotes.filter(q => q.status === "Nueva").length > 0 && (
              <span style={{ position: "absolute", top: "10px", right: "-14px", background: "var(--accent-primary)", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "0.6rem", fontWeight: "700" }}>{quotes.filter(q => q.status === "Nueva").length}</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="container-main" style={{ paddingTop: "40px", paddingBottom: "100px" }}>
        
        {/* TAB 1: PRODUCTOS */}
        {activeTab === "productos" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "white", padding: "12px 20px", borderRadius: "8px", border: "1px solid var(--border-base)", width: "350px" }}>
                <Search size={18} color="var(--text-muted)" />
                <input 
                  type="search" placeholder="Buscar producto..." 
                  value={search} onChange={e => setSearch(e.target.value)}
                  style={{ flex: 1, border: "none", outline: "none", fontSize: "0.95rem" }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{products.length} SKU Activos</span>
                <button className="btn" style={{ background: "var(--text-main)", color: "white", padding: "10px 16px" }} onClick={handleOpenNew}>
                  <Plus size={16} /> Nuevo Producto
                </button>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-base)", boxShadow: "0 12px 40px rgba(0,0,0,0.02)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    <th style={{ padding: "16px 24px" }}>Producto</th>
                    <th style={{ padding: "16px 24px" }}>Precio</th>
                    <th style={{ padding: "16px 24px" }}>Categoría</th>
                    <th style={{ padding: "16px 24px" }}>Etiquetas</th>
                    <th style={{ padding: "16px 24px", textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} style={{ borderBottom: "1px solid var(--border-base)", transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background="var(--bg-secondary)"} onMouseLeave={e => e.currentTarget.style.background="white"}>
                      <td style={{ padding: "16px 24px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                          <img src={p.images[0] || ""} alt="" style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover", background: "#f3f4f6" }} />
                          <div>
                            <div style={{ fontWeight: "600", color: "var(--text-main)", marginBottom: "4px" }}>{p.name}</div>
                            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>ID: {p.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "16px 24px" }}>
                        <div style={{ fontWeight: "600", color: "var(--text-main)" }}>${p.price}</div>
                        {p.originalPrice && <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "line-through" }}>${p.originalPrice}</div>}
                      </td>
                      <td style={{ padding: "16px 24px", color: "var(--text-muted)", fontSize: "0.95rem" }}>
                        {p.category} <span style={{ opacity: 0.5 }}>/</span> {p.subcategory}
                      </td>
                      <td style={{ padding: "16px 24px" }}>
                        <div style={{ display: "flex", gap: "6px" }}>
                          {p.isNew && <span className="badge badge-dark" style={{ fontSize: "0.65rem", padding: "4px 8px" }}>New</span>}
                          {p.isBestseller && <span className="badge" style={{ fontSize: "0.65rem", padding: "4px 8px", background: "rgba(0,86,210,0.1)", color: "var(--accent-primary)" }}>Top</span>}
                        </div>
                      </td>
                      <td style={{ padding: "16px 24px", textAlign: "right" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
                          <button className="btn btn-ghost" style={{ padding: "8px" }} onClick={() => handleOpenEdit(p)} title="Editar"><Edit2 size={16} /></button>
                          <button className="btn btn-ghost" style={{ padding: "8px", color: "#EF4444" }} onClick={() => confirm(`¿Eliminar ${p.name}?`) && deleteProduct(p.id)} title="Eliminar"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} style={{ padding: "60px 24px", textAlign: "center", color: "var(--text-muted)" }}>
                        No hay productos aquí. Usa el botón "Nuevo Producto" para empezar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* TAB 2: FILTROS */}
        {activeTab === "filtros" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", maxWidth: "900px" }}>
            
            {/* Categorías */}
            <div style={{ background: "white", borderRadius: "12px", border: "1px solid var(--border-base)", overflow: "hidden" }}>
              <div style={{ padding: "20px", borderBottom: "1px solid var(--border-base)", background: "var(--bg-secondary)" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "600" }}>Categorías</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: 0 }}>Tipos de prenda o servicio.</p>
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
                  <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Nueva categoría..." style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid var(--border-base)" }} />
                  <button onClick={() => { if(newCategory) { addCategory(newCategory); setNewCategory(""); } }} className="btn btn-primary" style={{ padding: "10px 16px" }}>Agregar</button>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  <li style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-base)", display: "flex", justifyContent: "space-between", color: "var(--text-muted)", background: "var(--bg-secondary)" }}>
                    <span>Todos <small>(Default)</small></span>
                  </li>
                  {categories.map(c => (
                    <li key={c} style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-base)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: "500" }}>{c}</span>
                      <button onClick={() => removeCategory(c)} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer", padding: "4px" }}><Trash2 size={16}/></button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Marcas */}
            <div style={{ background: "white", borderRadius: "12px", border: "1px solid var(--border-base)", overflow: "hidden" }}>
              <div style={{ padding: "20px", borderBottom: "1px solid var(--border-base)", background: "var(--bg-secondary)" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "600" }}>Marcas</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: 0 }}>Proveedores asociados al taller.</p>
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
                  <input type="text" value={newBrand} onChange={(e) => setNewBrand(e.target.value)} placeholder="Nueva marca..." style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid var(--border-base)" }} />
                  <button onClick={() => { if(newBrand) { addBrand(newBrand); setNewBrand(""); } }} className="btn btn-primary" style={{ padding: "10px 16px", background: "var(--text-main)" }}>Agregar</button>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  <li style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-base)", display: "flex", justifyContent: "space-between", color: "var(--text-muted)", background: "var(--bg-secondary)" }}>
                    <span>Todas <small>(Default)</small></span>
                  </li>
                  {brands.map(b => (
                    <li key={b} style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-base)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: "500" }}>{b}</span>
                      <button onClick={() => removeBrand(b)} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer", padding: "4px" }}><Trash2 size={16}/></button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 3: COTIZACIONES B2B */}
        {activeTab === "b2b" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {quotes.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px", background: "white", borderRadius: "12px", border: "1px solid var(--border-base)" }}>
                <Inbox size={48} color="var(--text-muted)" style={{ marginBottom: "16px", opacity: 0.5 }} />
                <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>Sin Cotizaciones B2B Aún</h3>
                <p style={{ color: "var(--text-muted)" }}>Las solicitudes del configurador empresarial aparecerán aquí.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
                {quotes.map(q => (
                  <div key={q.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "white", borderRadius: "12px", border: q.status === "Nueva" ? "1px solid var(--accent-primary)" : "1px solid var(--border-base)", position: "relative" }}>
                    {q.status === "Nueva" && (
                      <div style={{ position: "absolute", left: 0, top: "20px", bottom: "20px", width: "4px", background: "var(--accent-primary)", borderTopRightRadius: "4px", borderBottomRightRadius: "4px" }} />
                    )}
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "monospace" }}>{q.id}</span>
                        <span style={{ fontWeight: "600", fontSize: "1.1rem" }}>{q.contact.company || q.contact.name}</span>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{new Date(q.date).toLocaleString('es-MX', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}</span>
                      </div>
                      
                      <div style={{ padding: "6px 12px", background: "var(--bg-secondary)", borderRadius: "100px", fontSize: "0.85rem", fontWeight: "500", border: "1px solid var(--border-base)" }}>
                        {q.serviceType ? String(q.serviceType).toUpperCase() : "Desconocido"}
                      </div>
                      
                      <select 
                        value={q.status}
                        onChange={(e) => updateQuoteStatus(q.id, e.target.value as any)}
                        style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid var(--border-base)", outline: "none", fontSize: "0.85rem", background: q.status === "Nueva" ? "rgba(0,86,210,0.1)" : "transparent", color: q.status === "Nueva" ? "var(--accent-primary)" : "var(--text-main)", fontWeight: "600" }}
                      >
                        <option value="Nueva">Nueva</option>
                        <option value="Revisando">Revisando</option>
                        <option value="Contactado">Contactado</option>
                        <option value="Cerrada">Cerrada / Cobrada</option>
                        <option value="Rechazada">Rechazada</option>
                      </select>
                    </div>
                    
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => setViewQuoteId(q.id)} className="btn btn-ghost" style={{ padding: "8px 16px", background: "var(--bg-secondary)" }}>
                        <Eye size={16} /> Ver Detalles
                      </button>
                      <button onClick={() => confirm(`¿Eliminar la cotización ${q.id}?`) && deleteQuote(q.id)} className="btn btn-ghost" style={{ padding: "8px", color: "#EF4444" }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Modal de Lectura de Cotización */}
            <AnimatePresence>
              {viewQuoteId && (
                <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", justifyContent: "flex-end", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}>
                  <motion.div 
                    initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    style={{ width: "100%", maxWidth: "600px", height: "100%", background: "white", boxShadow: "-24px 0 64px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column" }}
                  >
                    <div style={{ padding: "24px 32px", borderBottom: "1px solid var(--border-base)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--bg-secondary)" }}>
                      <div>
                        <h2 style={{ fontSize: "1.4rem", fontWeight: "700", fontFamily: "Space Grotesk", marginBottom: "4px" }}>Detalle de Cotización</h2>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontFamily: "monospace" }}>Folio: {viewQuoteId}</span>
                      </div>
                      <button onClick={() => setViewQuoteId(null)} style={{ background: "white", border: "1px solid var(--border-base)", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><X size={20}/></button>
                    </div>
                    <div style={{ padding: "32px", overflowY: "auto", flex: 1 }}>
                      {(() => {
                        const quote = quotes.find(q => q.id === viewQuoteId);
                        if (!quote) return null;
                        
                        return (
                          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                            {/* Contacto */}
                            <div>
                               <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>Información del Cliente</h3>
                               <p><strong>Persona:</strong> {quote.contact.name}</p>
                               <p><strong>Empresa:</strong> {quote.contact.company || "No especificada"}</p>
                               <p><strong>Email:</strong> {quote.contact.email}</p>
                               <p><strong>Teléfono:</strong> {quote.contact.phone}</p>
                            </div>
                            
                            {/* Detalles del requerimiento */}
                            <div>
                               <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>Servicio Requerido: <span style={{ color: "var(--accent-primary)" }}>{String(quote.serviceType).toUpperCase()}</span></h3>
                               <p><strong>Timeline Esperado:</strong> {quote.details.timeline || "No especificado"}</p>
                               
                               {quote.assets?.logoName && (
                                 <p><strong>Logo / Marca:</strong> {quote.assets.logoName} {quote.details.needsDesign && "(Requiere diseño/ajuste)"}</p>
                               )}

                               {/* Ropa */}
                               {quote.details.selectedProduct && (
                                 <div style={{ marginTop: "16px", padding: "16px", background: "var(--bg-secondary)", borderRadius: "8px" }}>
                                   <p style={{ fontWeight: "600", marginBottom: "8px" }}>Prenda Base: {quote.details.selectedProduct.name}</p>
                                   <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Matriz de Tallas:</p>
                                   <ul style={{ listStyle: "none", padding: 0, marginTop: "8px" }}>
                                     {Object.entries(quote.details.sizeMatrix || {}).filter(([_,v])=>v>0).map(([s, v]) => (
                                       <li key={s} style={{ display: "inline-block", background: "white", border: "1px solid var(--border-base)", padding: "4px 8px", marginRight: "8px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: "600" }}>{s}: {v} pzas</li>
                                     ))}
                                   </ul>
                                 </div>
                               )}
                               
                               {/* Señaletica */}
                               {quote.details.volumen && <p style={{ marginTop: "8px" }}><strong>Volumen:</strong> {quote.details.volumen}</p>}
                               {quote.details.medidas && <p><strong>Medidas:</strong> {quote.details.medidas}</p>}
                               {quote.details.instalacion && <p><strong>Instalación requerida:</strong> {quote.details.instalacion}</p>}
                               
                               {/* Digital */}
                               {quote.details.estilo && <p style={{ marginTop: "8px" }}><strong>Estilo Visual:</strong> {quote.details.estilo}</p>}
                               {quote.details.alcance && <p><strong>Alcance Proyecto:</strong> {quote.details.alcance}</p>}

                               {quote.details.notes && (
                                 <div style={{ marginTop: "16px" }}>
                                   <strong>Notas Adicionales:</strong>
                                   <p style={{ padding: "12px", background: "var(--bg-secondary)", borderRadius: "8px", fontSize: "0.9rem", marginTop: "8px" }}>{quote.details.notes}</p>
                                 </div>
                               )}
                            </div>
                          </div>
                        )
                      })()}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </main>

      {/* Editor Modal de Nuevo/Editar Producto (Para TAB 1) */}
      <AnimatePresence>
        {isModalOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", justifyContent: "flex-end", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}>
            <motion.div 
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{ width: "100%", maxWidth: "600px", height: "100%", background: "white", boxShadow: "-24px 0 64px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column" }}
            >
              <div style={{ padding: "24px 32px", borderBottom: "1px solid var(--border-base)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--bg-secondary)" }}>
                <div>
                  <h2 style={{ fontSize: "1.4rem", fontWeight: "700", fontFamily: "Space Grotesk", marginBottom: "4px" }}>{editingId ? "Editar Producto" : "Nuevo Producto"}</h2>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 }}>Gestión de catálogo dinámico</p>
                </div>
                <button onClick={() => setModalOpen(false)} style={{ background: "white", border: "1px solid var(--border-base)", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><X size={20}/></button>
              </div>

              <div style={{ padding: "32px", overflowY: "auto", flex: 1 }}>
                
                <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>1. Información Base</h3>
                <InputRow label="Nombre Comercial *">
                  <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-strong)", outline: "none" }} placeholder="Ej. Playera Premium de Algodón" />
                </InputRow>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <InputRow label="Categoría *">
                    <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-base)", outline: "none", background: "white" }}>
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </InputRow>
                  <InputRow label="Marca Proveedor *">
                    <select value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-base)", outline: "none", background: "white" }}>
                      {brands.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </InputRow>
                </div>
                
                <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", marginTop: "32px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>2. Finanzas </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <InputRow label="Precio de Venta ($) *">
                    <input type="number" value={formData.price || ""} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-strong)", outline: "none", color: "var(--accent-primary)", fontWeight: "700" }} />
                  </InputRow>
                  <InputRow label="Precio Original ($ Tacha)">
                    <input type="number" value={formData.originalPrice || ""} onChange={e => setFormData({...formData, originalPrice: parseFloat(e.target.value)})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-base)", outline: "none" }} placeholder="Deja vacío si no hay promo" />
                  </InputRow>
                </div>

                <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", marginTop: "32px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>3. Visuales & Etiquetas</h3>
                <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", cursor: "pointer" }}>
                    <input type="checkbox" checked={formData.isNew} onChange={e => setFormData({...formData, isNew: e.target.checked})} style={{ width: "16px", height: "16px", accentColor: "var(--text-main)" }}/> Badge "Nuevo"
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", cursor: "pointer" }}>
                    <input type="checkbox" checked={formData.isBestseller} onChange={e => setFormData({...formData, isBestseller: e.target.checked})} style={{ width: "16px", height: "16px", accentColor: "var(--accent-primary)" }}/> Badge "Más Vendido"
                  </label>
                </div>
                
                <InputRow label="URLs de Galería (Unsplash o CDN externo) *">
                  <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                    <input type="url" value={tempImage} onChange={e => setTempImage(e.target.value)} placeholder="https://images.unsplash.com/..." style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid var(--border-base)" }} />
                    <button onClick={() => { if(tempImage && tempImage.includes('http')) { setFormData({...formData, images: [...(formData.images||[]), tempImage]}); setTempImage(""); } }} style={{ padding: "0 16px", borderRadius: "8px", background: "var(--bg-secondary)", border: "1px solid var(--border-base)", cursor: "pointer" }}>Añadir</button>
                  </div>
                  {formData.images && formData.images.length > 0 && (
                     <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
                       {formData.images.map((img, i) => (
                         <div key={i} style={{ position: "relative", width: "80px", height: "80px", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--border-base)" }}>
                           <img src={img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                           <button onClick={() => setFormData({...formData, images: formData.images?.filter((_, idx) => idx !== i)})} style={{ position: "absolute", top: "4px", right: "4px", background: "rgba(255,0,0,0.8)", color: "white", border: "none", borderRadius: "50%", padding: "4px", cursor: "pointer" }}><X size={10} /></button>
                         </div>
                       ))}
                     </div>
                  )}
                </InputRow>

                <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "16px", marginTop: "32px", borderBottom: "1px dashed var(--border-base)", paddingBottom: "12px" }}>4. Detalles Abundantes</h3>
                <InputRow label="Descripción Larga (Aparece en Ficha)">
                  <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--border-base)", outline: "none", fontFamily: "Inter", resize: "vertical" }} placeholder="Cuéntale a tu cliente por qué este producto es increíble..." />
                </InputRow>

                <InputRow label="Características Técnicas">
                  <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                    <input type="text" value={tempFeature} onChange={e => setTempFeature(e.target.value)} placeholder="Ej. Doble costura reforzada" style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid var(--border-base)" }} />
                    <button onClick={() => { if(tempFeature) { setFormData({...formData, features: [...(formData.features||[]), tempFeature]}); setTempFeature(""); } }} style={{ padding: "0 16px", borderRadius: "8px", background: "var(--bg-secondary)", border: "1px solid var(--border-base)", cursor: "pointer" }}>Añadir</button>
                  </div>
                  {formData.features && formData.features.length > 0 && (
                     <ul style={{ margin: "12px 0 0 0", paddingLeft: "0", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                       {formData.features.map((f, i) => (
                         <li key={i} style={{ marginBottom: "6px", display: "flex", justifyContent: "space-between", background: "var(--bg-secondary)", padding: "8px 12px", borderRadius: "6px" }}>
                           {f} <button onClick={() => setFormData({...formData, features: formData.features?.filter((_, idx)=>idx !== i)})} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer", fontSize: "0.8rem", marginLeft: "8px" }}><Trash2 size={14}/></button>
                         </li>
                       ))}
                     </ul>
                  )}
                </InputRow>

              </div>

              <div style={{ padding: "24px 32px", borderTop: "1px solid var(--border-base)", background: "white", display: "flex", gap: "16px" }}>
                <button onClick={() => setModalOpen(false)} style={{ flex: 1, padding: "14px", background: "white", border: "1px solid var(--border-base)", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>Cancelar</button>
                <button onClick={handleSave} style={{ flex: 2, padding: "14px", background: "var(--accent-primary)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <Save size={18} /> Guardar Producto
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
