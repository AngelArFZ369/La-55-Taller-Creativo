import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { OpeningLoading } from "@/components/ui/OpeningLoading";

export const metadata: Metadata = {
  title: {
    default: "La 55 Taller Creativo — Artes Gráficas y Producción Textil",
    template: "%s | La 55 Taller Creativo",
  },
  description:
    "Especialistas en artes gráficas, serigrafía, bordado e impresión digital. Producción textil de alta gama para empresas en México con enfoque en el detalle.",
  keywords: [
    "serigrafía San Luis Río Colorado",
    "bordado Sonora",
    "impresión textil",
    "uniformes empresariales",
    "señalética industrial",
    "La 55 Taller",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "La 55 Taller Creativo",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "La 55 Taller Creativo",
              description: "Artes gráficas y producción textil de alta calidad. Serigrafía, bordado, impresión digital y soluciones visuales para marcas.",
              url: "https://la55taller.com",
              sameAs: [],
            }),
          }}
        />
        <script
          id="anti-flicker"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var isForced = window.location.search.indexOf('force_loading=1') !== -1;
                var isCleared = window.location.search.indexOf('clear_storage=1') !== -1;
                var hasLoaded = sessionStorage.getItem('la55_initial_load');
                if (!hasLoaded || isForced || isCleared) {
                  document.documentElement.classList.add('loading-active');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        <OpeningLoading />
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CartDrawer />
        <ToastProvider />
      </body>
    </html>
  );
}
