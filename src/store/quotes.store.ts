import { create } from "zustand";
import { persist } from "zustand/middleware";
import { WizardData } from "./wizard.store";

export interface B2BQuote {
  id: string;
  date: string;
  status: "Nueva" | "Revisando" | "Contactado" | "Cerrada" | "Rechazada";
  serviceType: WizardData["serviceType"];
  contact: {
    name: string;
    email: string;
    phone: string;
    company: string;
  };
  details: {
    // Shared
    timeline?: string;
    notes?: string;
    needsDesign?: boolean;
    // Taller/Textil
    selectedProduct?: any;
    sizeMatrix?: Record<string, number>;
    // Señalética
    medidas?: string;
    volumen?: string;
    instalacion?: string;
    // Digital
    alcance?: string;
    estilo?: string;
  };
  assets: {
    logoPreview?: string | null;
    logoName?: string;
  };
}

interface QuoteStore {
  quotes: B2BQuote[];
  addQuote: (quote: Omit<B2BQuote, "id" | "date" | "status">) => void;
  updateQuoteStatus: (id: string, status: B2BQuote["status"]) => void;
  deleteQuote: (id: string) => void;
}

export const useQuoteStore = create<QuoteStore>()(
  persist(
    (set) => ({
      quotes: [],

      addQuote: (quoteData) =>
        set((state) => {
          const newQuote: B2BQuote = {
            ...quoteData,
            id: `QT-${Date.now().toString().slice(-6)}`,
            date: new Date().toISOString(),
            status: "Nueva",
          };
          return { quotes: [newQuote, ...state.quotes] };
        }),

      updateQuoteStatus: (id, status) =>
        set((state) => ({
          quotes: state.quotes.map((q) => (q.id === id ? { ...q, status } : q)),
        })),

      deleteQuote: (id) =>
        set((state) => ({
          quotes: state.quotes.filter((q) => q.id !== id),
        })),
    }),
    {
      name: "la55-quotes-storage",
    }
  )
);
