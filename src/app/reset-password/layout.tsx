import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | ESM Helpline",
  description: "Set a new password for your ESM Helpline veteran portal account.",
  robots: { index: false, follow: false },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
