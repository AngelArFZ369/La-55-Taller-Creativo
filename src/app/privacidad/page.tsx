import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad — La 55 Taller Creativo",
  description:
    "Consulta cómo protegemos tus datos personales, logotipos corporativos y activos digitales en La 55 Taller Creativo.",
};

import { PrivacyPolicyPage } from "@/components/institutional/PrivacyPolicyPage";

export default function Privacidad() {
  return <PrivacyPolicyPage />;
}
