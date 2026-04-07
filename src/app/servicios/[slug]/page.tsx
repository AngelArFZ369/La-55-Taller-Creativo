import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SerigrafiaPage } from "@/components/services/SerigrafiaPage";
import { BordadoPage } from "@/components/services/BordadoPage";
import { ImpresionDigitalPage } from "@/components/services/ImpresionDigitalPage";
import { SenaleticaPage } from "@/components/services/SenaleticaPage";
import { DisenoPage } from "@/components/services/DisenoPage";
import { WebDevPage } from "@/components/services/WebDevPage";

interface Props {
  params: Promise<{ slug: string }>;
}

const SERVICE_META: Record<string, { title: string; description: string }> = {
  serigrafia: {
    title: "Serigrafía Industrial — Tinta que resiste décadas | La 55 Taller",
    description: "Serigrafía con plastisol curado a 160°C. Hasta 8 colores, 80+ lavados garantizados. Desde 24 piezas. Cotización en 24h.",
  },
  bordado: {
    title: "Bordado Computarizado — Identidad en relieve 3D | La 55 Taller",
    description: "Bordado computarizado Brother industrial. 15k puntadas/min, +400 colores Madeira. Desde 12 piezas. La técnica premium para uniformes corporativos.",
  },
  "impresion-digital": {
    title: "Impresión Digital DTF y Sublimación | La 55 Taller",
    description: "Impresión DTF y Sublimación full-color sin límite de colores. Sin mínimo de piezas. Entrega en 1–2 días. Foto-realismo sobre cualquier tela.",
  },
  senaletica: {
    title: "Señalética Corporativa NOM Certificada | La 55 Taller",
    description: "Señalética fotoluminiscente NOM-003, NOM-010. Rótulos 3D, tótems, señalética de evacuación. Instalación certificada. Diagnóstico gratuito.",
  },
  diseno: {
    title: "Diseño Gráfico & Dirección de Arte — Identidad Visual | La 55 Taller",
    description: "Identidad visual, diseño para uniformes, editorial y redes sociales. Arte preparado para producción. Concepto en 72h. Archivos maestros incluidos.",
  },
  "desarrollo-web": {
    title: "Desarrollo Web & Ecosistemas Digitales — Next.js | La 55 Taller",
    description: "Desarrollo de páginas web con Next.js. Landing pages, sitios corporativos y tiendas en línea. Lighthouse 95+, LCP < 2s. Diseño 100% personalizado.",
  },
};

export async function generateStaticParams() {
  return [
    "serigrafia",
    "bordado",
    "impresion-digital",
    "senaletica",
    "diseno",
    "desarrollo-web",
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = SERVICE_META[slug];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description },
  };
}

const SERVICE_COMPONENTS: Record<string, React.ComponentType> = {
  serigrafia: SerigrafiaPage,
  bordado: BordadoPage,
  "impresion-digital": ImpresionDigitalPage,
  senaletica: SenaleticaPage,
  diseno: DisenoPage,
  "desarrollo-web": WebDevPage,
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const Component = SERVICE_COMPONENTS[slug];
  if (!Component) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: SERVICE_META[slug]?.title,
            description: SERVICE_META[slug]?.description,
            provider: {
              "@type": "LocalBusiness",
              name: "La 55 Taller Creativo",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tijuana",
                addressRegion: "BC",
                addressCountry: "MX",
              },
            },
          }),
        }}
      />
      <Component />
    </>
  );
}
