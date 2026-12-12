import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Veteran Portal Sign In | ESM Helpline Polur",
  description: "Sign in to your Ex-Servicemen Helpline account to view and manage your assistance requests.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
