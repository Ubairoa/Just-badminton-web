import type { Metadata } from "next";
import { AdminClient } from "@/components/admin/AdminClient";
import { getAdminSession } from "@/lib/auth";
import { detectStorageBackend, getCmsData } from "@/lib/cmsStorage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin | Just_Badminton",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [session, cmsData] = await Promise.all([getAdminSession(), getCmsData()]);

  return (
    <AdminClient
      initialAuthenticated={session.authenticated}
      initialUsername={session.username}
      initialData={cmsData}
      storageBackend={detectStorageBackend()}
      githubConfigured={Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO)}
      isProduction={process.env.VERCEL === "1"}
    />
  );
}
