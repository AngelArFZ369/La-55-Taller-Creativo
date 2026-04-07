import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Envíos — La 55 Taller Creativo",
  description:
    "Conoce nuestras políticas de logística y envío nacional para pedidos industriales de serigrafía y bordado en San Luis Río Colorado, Sonora y todo México.",
};

import { ShippingPolicyPage } from "@/components/institutional/ShippingPolicyPage";

export default function Politicas() {
  return <ShippingPolicyPage />;
}
