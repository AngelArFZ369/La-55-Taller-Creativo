import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes — La 55 Taller Creativo",
  description:
    "Resuelve tus dudas sobre procesos de serigrafía, bordado, mínimos de pedido y logística industrial. Soporte técnico para tus proyectos corporativos.",
};

import { FAQPage } from "@/components/institutional/FAQPage";

export default function FAQ() {
  return <FAQPage />;
}
