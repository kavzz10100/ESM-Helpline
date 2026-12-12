import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Operations Login | ESM Helpline Polur",
  description: "Restricted staff authentication portal for ESM Helpline Polur operations officers.",
  robots: { index: false, follow: false },
};

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
