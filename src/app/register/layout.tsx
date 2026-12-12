import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register Veteran Account | ESM Helpline Polur",
  description: "Create an ESM Helpline Polur account for veterans, Veer Naris, and military family members.",
  robots: { index: false, follow: false },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
