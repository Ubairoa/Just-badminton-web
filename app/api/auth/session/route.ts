import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { detectStorageBackend } from "@/lib/cmsStorage";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: session.authenticated,
    username: session.username,
    storageBackend: detectStorageBackend(),
    githubConfigured: Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO),
    isProduction: process.env.VERCEL === "1",
  });
}
