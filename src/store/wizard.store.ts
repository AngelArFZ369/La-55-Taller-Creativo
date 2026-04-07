import { create } from "zustand";
import { useQuoteStore } from "./quotes.store";

export interface WizardData {
  serviceType: "serigrafia" | "bordado" | "impresion" | "senaletica" | "diseno" | "web" | null;

  // Step 2: Uploads
  logo: File | null;
  logoPreview: string | null;
  logoName: string;
  needsDesign: boolean;

  // Step 3 / 4 / 5 variables 
  selectedProduct: any | null; // Textil (Prenda)
  sizeMatrix: Record<string, number>; // Textil (Tallas)
  medidas: string; // Señaletica
  volumen: string; // Señaletica
  instalacion: string; // Señaletica (Logística)
  alcance: string; // Digital (Brief/Alcance)
  estilo: string; // Digital (Estilo Visual / Plataforma)
  timeline: string; // Global Logística/Tiempos
  notes: string; // Reused for extra comments

  // Step 6: Contact
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  company: string;

  // Navigation
  currentStep: number;
  isSubmitting: boolean;
  isSuccess: boolean;
}

interface WizardStore extends WizardData {
  setServiceType: (type: WizardData["serviceType"]) => void;
  setNeedsDesign: (needs: boolean) => void;
  setLogo: (file: File | null, preview: string | null) => void;
  setProduct: (product: any) => void;
  setSizeMatrix: (matrix: Record<string, number>) => void;
  setField: (field: keyof WizardData, value: any) => void;
  setContact: (data: Partial<Pick<WizardData, "contactName" | "contactEmail" | "contactPhone" | "company" | "notes">>) => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  submit: () => Promise<void>;
  reset: () => void;
}

const initialState: WizardData = {
  serviceType: null,
  logo: null,
  logoPreview: null,
  logoName: "",
  needsDesign: false,
  selectedProduct: null,
  sizeMatrix: { XS: 0, S: 0, M: 0, L: 0, XL: 0, XXL: 0 },
  medidas: "",
  volumen: "",
  instalacion: "",
  alcance: "",
  estilo: "",
  timeline: "",
  notes: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  company: "",
  currentStep: 1,
  isSubmitting: false,
  isSuccess: false,
};

export const useWizardStore = create<WizardStore>((set, get) => ({
  ...initialState,

  setServiceType: (type) => set({ serviceType: type }),
  setNeedsDesign: (needs) => set({ needsDesign: needs }),
  setLogo: (file, preview) => set({ logo: file, logoPreview: preview, logoName: file?.name ?? "", needsDesign: false }),
  setProduct: (product) => set({ selectedProduct: product }),
  setSizeMatrix: (matrix) => set({ sizeMatrix: matrix }),
  setField: (field, value) => set({ [field]: value } as any),
  setContact: (data) => set((s) => ({ ...s, ...data })),

  goToStep: (step) => set({ currentStep: step }),
  nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 6) })),
  prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 1) })),

  submit: async () => {
    set({ isSubmitting: true });
    
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1500));
    
    // Save to persistence Quotes store
    const st = get();
    useQuoteStore.getState().addQuote({
      serviceType: st.serviceType,
      contact: {
        name: st.contactName,
        email: st.contactEmail,
        phone: st.contactPhone,
        company: st.company
      },
      details: {
        timeline: st.timeline,
        notes: st.notes,
        needsDesign: st.needsDesign,
        selectedProduct: st.selectedProduct,
        sizeMatrix: st.sizeMatrix,
        medidas: st.medidas,
        volumen: st.volumen,
        instalacion: st.instalacion,
        alcance: st.alcance,
        estilo: st.estilo
      },
      assets: {
        logoPreview: st.logoPreview,
        logoName: st.logoName
      }
    });

    set({ isSubmitting: false, isSuccess: true });
  },

  reset: () => set(initialState),
}));
