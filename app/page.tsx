import { ClubLanding } from "@/components/ClubLanding";
import { getAdminSession } from "@/lib/auth";
import { getCmsData } from "@/lib/cmsStorage";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [cmsData, session] = await Promise.all([getCmsData(), getAdminSession()]);

  return (
    <ClubLanding
      initialData={cmsData}
      initialIsAdmin={session.authenticated}
      initialUsername={session.username}
    />
  );
}
