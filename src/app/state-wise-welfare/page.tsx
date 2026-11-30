import type { Metadata } from "next";
import StateWelfarePageContent from "@/components/StateWelfarePageContent";

export const metadata: Metadata = {
  title: "State-wise Ex-Servicemen Welfare Schemes in India",
  description:
    "Explore state-wise ex-servicemen welfare schemes, Rajya Sainik Board grants, reservations, financial assistance, and ZSB contacts across all 36 Indian states and UTs.",
  alternates: { canonical: "/state-wise-welfare" },
  openGraph: {
    type: "website",
    url: "/state-wise-welfare",
    title: "State-wise Ex-Servicemen Welfare Schemes in India | ESM Helpline",
    description:
      "Explore state-wise ex-servicemen welfare schemes, Rajya Sainik Board grants, reservations, financial assistance, and ZSB contacts across all 36 Indian states and UTs.",
    images: [{ url: "/map.png", width: 1983, height: 793, alt: "State-wise Ex-Servicemen Welfare Schemes Map" }],
  },
};

export default function StateWiseWelfarePage() {
  return <StateWelfarePageContent />;
}
