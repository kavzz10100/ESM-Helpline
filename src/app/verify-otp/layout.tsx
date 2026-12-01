import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify OTP | ESM Helpline",
  description: "Complete one-time passcode verification for your ESM Helpline account.",
  robots: { index: false, follow: false },
};

export default function VerifyOtpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
