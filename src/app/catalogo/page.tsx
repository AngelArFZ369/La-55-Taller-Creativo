import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";

export const metadata: Metadata = {
  title: "Catálogo Textil — Polos, Chamarras, Gorras y más",
  description:
    "Explora nuestro catálogo de prendas premium para personalización corporativa. Filtrado por marca, color, material y técnica de impresión.",
};

export default function CatalogoPage() {
  return <CatalogPage />;
}
