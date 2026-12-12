import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getUserSession } from "@/lib/userAuth";
import { getSavedChecklists, getUserProfile } from "@/lib/profileStore";
import { getAllServiceChecklists } from "@/lib/checklistStore";
import ProfileClient from "@/components/profile/ProfileClient";

export const metadata: Metadata = {
  title: "My Profile | ESM Helpline Polur",
  description:
    "Manage your personal details, service branch profile, saved document checklists, and account security on ESM Helpline Polur.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await getUserSession();
  if (!session) {
    redirect("/login?redirect=/profile");
  }

  const [profile, savedChecklists] = await Promise.all([
    getUserProfile(session),
    getSavedChecklists(session),
  ]);
  const checklistCatalog = getAllServiceChecklists();

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#FAF9F6] py-16 text-center text-sm text-[#4B574E]">
          Loading profile...
        </div>
      }
    >
      <ProfileClient
        initialProfile={profile}
        initialChecklists={savedChecklists}
        checklistCatalog={checklistCatalog}
      />
    </Suspense>
  );
}
