import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | ESM Helpline Polur",
  description: "Reset your ESM Helpline Polur veteran portal password using OTP verification.",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
