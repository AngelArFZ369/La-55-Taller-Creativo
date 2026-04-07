import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones — La 55 Taller Creativo",
  description:
    "Consulta nuestros términos legales, políticas de pago (50/50), aprobaciones de diseño y garantías de calidad para proyectos industriales en San Luis Río Colorado.",
};

import { TermsPage } from "@/components/institutional/TermsPage";

export default function Terminos() {
  return <TermsPage />;
}
