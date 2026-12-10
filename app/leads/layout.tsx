import type { ReactNode } from "react";
import type { Metadata } from "next";
import AuthGate from "@/components/AuthGate";

export const metadata: Metadata = {
  title: "Leads | Vaishnavi Enterprise",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
