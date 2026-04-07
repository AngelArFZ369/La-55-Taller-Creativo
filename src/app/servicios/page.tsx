import type { Metadata } from "next";
import { ServicesHub } from "@/components/services/ServicesHub";

export const metadata: Metadata = {
  title: "Servicios — Serigrafía, Bordado, Impresión Digital y Señalética",
  description:
    "Nuestras seis disciplinas en artes gráficas y textiles. Serigrafía industrial, bordado computarizado, impresión digital y señalética corporativa.",
};

export default function ServiciosPage() {
  return <ServicesHub />;
}
