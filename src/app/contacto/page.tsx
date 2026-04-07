import type { Metadata } from "next";
import { ContactPage } from "@/components/institutional/ContactPage";

export const metadata: Metadata = {
  title: "Contacto — La 55 Taller Creativo",
  description: "Contáctanos para proyectos de serigrafía, bordado, impresión digital y señalética corporativa.",
};

export default function ContactoPage() {
  return <ContactPage />;
}
