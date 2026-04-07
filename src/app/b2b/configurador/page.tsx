import type { Metadata } from "next";
import { B2BWizard } from "@/components/b2b/B2BWizard";

export const metadata: Metadata = {
  title: "Configurador B2B — Cotización Corporativa | La 55 Taller",
  description:
    "Cotiza tu pedido corporativo en 5 pasos. Sube tu logo, elige prendas, define tallas y recibe una propuesta técnica en 24 horas.",
};

export default function ConfiguradorPage() {
  return <B2BWizard />;
}
