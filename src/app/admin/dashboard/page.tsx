import type { Metadata } from "next";
import DashboardPage from "@/components/admin/DashboardPage";

export const metadata: Metadata = {
  title: "Admin Panel — La 55",
  description: "Gestión de catálogo, B2B y finanzas.",
};

export default function AdminDashboardPage() {
  return <DashboardPage />;
}
