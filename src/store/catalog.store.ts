import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS as INITIAL_PRODUCTS, Product } from "@/data/catalog";

interface CatalogStore {
  products: Product[];
  categories: string[];
  brands: string[];
  
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  addCategory: (cat: string) => void;
  removeCategory: (cat: string) => void;
  addBrand: (brand: string) => void;
  removeBrand: (brand: string) => void;
  
  resetToDefault: () => void;
}

export const useCatalogStore = create<CatalogStore>()(
  persist(
    (set) => ({
      products: INITIAL_PRODUCTS,
      categories: ["Polos", "Chamarras", "Sudaderas", "Accesorios", "Industrial"],
      brands: ["Yazbek", "ProWear", "Flexfit", "WorkPro"],

      addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
      updateProduct: (id, updated) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updated } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      addCategory: (cat) => set((s) => ({ categories: s.categories.includes(cat) ? s.categories : [...s.categories, cat] })),
      removeCategory: (cat) => set((s) => ({ categories: s.categories.filter((c) => c !== cat) })),
      addBrand: (brand) => set((s) => ({ brands: s.brands.includes(brand) ? s.brands : [...s.brands, brand] })),
      removeBrand: (brand) => set((s) => ({ brands: s.brands.filter((b) => b !== brand) })),

      resetToDefault: () => set({ 
        products: INITIAL_PRODUCTS,
        categories: ["Polos", "Chamarras", "Sudaderas", "Accesorios", "Industrial"],
        brands: ["Yazbek", "ProWear", "Flexfit", "WorkPro"]
      }),
    }),
    {
      name: "la55-catalog-storage",
    }
  )
);
