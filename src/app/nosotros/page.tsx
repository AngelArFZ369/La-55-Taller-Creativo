import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros — La 55 Taller Creativo",
  description:
    "Conoce la filosofía, historia y capacidad productiva de La 55 Taller Creativo. 18 años de precisión milimétrica en Tijuana, BC.",
};

import { AboutPage } from "@/components/institutional/AboutPage";

export default function NosotrosPage() {
  return <AboutPage />;
}
