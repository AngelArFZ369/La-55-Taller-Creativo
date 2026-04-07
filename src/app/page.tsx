import type { Metadata } from "next";
import {
  HeroParallax,
  TrustMarquee,
  BentoRouting,
  ValuePillars,
  ProcessFlow,
  CTABanner,
} from "@/components/home/HomeSections";
import { ShowroomSection } from "@/components/home/FeaturedSection";

export const metadata: Metadata = {
  title: "La 55 Taller Creativo — Artes Gráficas y Producción Textil",
  description:
    "Serigrafía, bordado, impresión digital y señalética para empresas. Producción de alto volumen con calidad de exhibición.",
};

export default function HomePage() {
  return (
    <>
      <HeroParallax />
      <TrustMarquee />
      <BentoRouting />
      <ValuePillars />
      <ProcessFlow />
      <ShowroomSection />
      <CTABanner />
    </>
  );
}
