"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart.store";

export function CartDrawer() {
  const { isOpen, items, closeCart, removeItem, updateQuantity, total: getTotal } = useCartStore();
  const total = getTotal();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="drawer-overlay"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="drawer-panel"
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px",
                borderBottom: "1px solid var(--border-base)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ShoppingBag size={20} color="var(--accent-primary)" />
                <h2
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: "700",
                    fontSize: "1.1rem",
                    color: "var(--text-main)",
                  }}
                >
                  Tu Carrito
                </h2>
                {items.length > 0 && (
                  <span
                    className="badge badge-blue"
                    style={{ marginLeft: "4px" }}
                    aria-label={`${items.length} artículos`}
                  >
                    {items.length}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                aria-label="Cerrar carrito"
                id="cart-close-btn"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  border: "1px solid var(--border-base)",
                  borderRadius: "8px",
                  background: "none",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                  transition: "all 200ms",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
              {items.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "16px",
                    padding: "80px 24px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      background: "var(--bg-secondary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ShoppingBag size={32} color="var(--text-muted)" />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: "600",
                        fontSize: "1.1rem",
                        marginBottom: "8px",
                      }}
                    >
                      Tu mesa de trabajo está vacía.
                    </p>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                      Explora nuestro catálogo textil.
                    </p>
                  </div>
                  <Link
                    href="/catalogo"
                    onClick={closeCart}
                    className="btn btn-primary"
                    style={{ marginTop: "8px" }}
                  >
                    Explorar textiles
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}-${item.color}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      style={{
                        display: "flex",
                        gap: "16px",
                        padding: "16px",
                        background: "var(--bg-secondary)",
                        borderRadius: "12px",
                      }}
                    >
                      {/* Image */}
                      <div
                        style={{
                          width: "72px",
                          height: "72px",
                          borderRadius: "8px",
                          overflow: "hidden",
                          background: "var(--border-base)",
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>

                      {/* Details */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontWeight: "600",
                            fontSize: "0.9rem",
                            marginBottom: "4px",
                            color: "var(--text-main)",
                          }}
                        >
                          {item.name}
                        </p>
                        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "12px" }}>
                          Talla: {item.size} · {item.color}
                        </p>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          {/* Qty */}
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              background: "white",
                              border: "1px solid var(--border-base)",
                              borderRadius: "6px",
                              padding: "4px",
                            }}
                          >
                            <button
                              onClick={() =>
                                item.quantity > 1
                                  ? updateQuantity(item.id, item.quantity - 1)
                                  : removeItem(item.id)
                              }
                              aria-label="Reducir cantidad"
                              style={{
                                width: "24px",
                                height: "24px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                border: "none",
                                background: "none",
                                cursor: "pointer",
                                borderRadius: "4px",
                                color: "var(--text-muted)",
                              }}
                            >
                              <Minus size={12} />
                            </button>
                            <span style={{ fontSize: "0.85rem", fontWeight: "600", minWidth: "20px", textAlign: "center" }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Aumentar cantidad"
                              style={{
                                width: "24px",
                                height: "24px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                border: "none",
                                background: "none",
                                cursor: "pointer",
                                borderRadius: "4px",
                                color: "var(--text-muted)",
                              }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                            }}
                          >
                            <span style={{ fontWeight: "700", fontSize: "0.95rem" }}>
                              ${(item.price * item.quantity).toLocaleString("es-MX")}
                            </span>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label="Eliminar artículo"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                border: "none",
                                background: "none",
                                cursor: "pointer",
                                color: "var(--text-muted)",
                                transition: "color 200ms",
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--error)")}
                              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                style={{
                  padding: "24px",
                  borderTop: "1px solid var(--border-base)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Subtotal</span>
                  <span style={{ fontWeight: "700", fontSize: "1.1rem" }}>
                    ${total.toLocaleString("es-MX")} MXN
                  </span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "20px" }}>
                  IVA incluido. Envío calculado al finalizar.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn btn-primary btn-lg"
                  id="cart-checkout-btn"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Finalizar Pedido
                  <ArrowRight size={18} />
                </Link>
                <button
                  onClick={closeCart}
                  className="btn btn-ghost"
                  style={{ width: "100%", marginTop: "12px" }}
                >
                  Seguir explorando
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
