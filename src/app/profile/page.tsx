import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getUserSession } from "@/lib/userAuth";
import {
  getSavedChecklists,
  getUserDocuments,
  getUserProfile,
} from "@/lib/profileStore";
import { getAllServiceChecklists } from "@/lib/checklistStore";
import { getUserRequestsByAccount } from "@/lib/adminStore";
import { getService } from "@/lib/services";
import { SITE_NAME } from "@/lib/site";
import ProfileClient from "@/components/profile/ProfileClient";

export const metadata: Metadata = {
  title: "My Profile",
  description: `Manage your personal details, service branch profile, documents, and notifications on ${SITE_NAME}.`,
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function ProfileSkeleton() {
  return (
    <div className="container-x py-10" aria-busy="true" aria-label="Loading veteran profile">
      <div className="grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)]">
        <div className="h-[460px] animate-pulse rounded-2xl bg-[#183D2B]/25" />
        <div className="space-y-6">
          <div className="h-36 animate-pulse rounded-2xl bg-[#E5E9E1]" />
          <div className="h-64 animate-pulse rounded-2xl bg-[#E5E9E1]" />
        </div>
      </div>
    </div>
  );
}

export default async function ProfilePage() {
  const session = await getUserSession();
  if (!session) {
    redirect("/login?redirect=/profile");
  }

  const [profile, savedChecklists, userDocuments, rawRequests] = await Promise.all([
    getUserProfile(session),
    getSavedChecklists(session),
    getUserDocuments(session),
    getUserRequestsByAccount({
      mobile: session.mobile,
      email: session.email || undefined,
    }),
  ]);

  const checklistCatalog = getAllServiceChecklists();
  const requests = rawRequests.map((r) => {
    const svc = getService(r.service_slug);
    return {
      request_id: r.request_id,
      service_slug: r.service_slug,
      serviceTitle: svc?.title ?? r.service_slug.replace(/-/g, " "),
      status: r.status,
      public_note: r.public_note ?? null,
      created_at: r.created_at,
      updated_at: r.updated_at,
    };
  });

  const sessionExpIso = new Date(session.exp * 1000).toISOString();

  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileClient
        initialProfile={profile}
        initialChecklists={savedChecklists}
        initialDocuments={userDocuments}
        initialRequests={requests}
        checklistCatalog={checklistCatalog}
        sessionExp={sessionExpIso}
      />
    </Suspense>
  );
}
