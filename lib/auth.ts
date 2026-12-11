import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "jb_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface AdminSession {
  authenticated: boolean;
  username?: string;
}

function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME?.trim() || "",
    password: process.env.ADMIN_PASSWORD || "",
  };
}

function getSessionSecret(): string {
  const { username, password } = getAdminCredentials();
  return (
    process.env.ADMIN_SESSION_SECRET ||
    crypto
      .createHash("sha256")
      .update(`just-badminton-session:${username}:${password}`)
      .digest("hex")
  );
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(username: string, password: string): {
  valid: boolean;
  configured: boolean;
} {
  const expected = getAdminCredentials();
  if (!expected.username || !expected.password) {
    return { valid: false, configured: false };
  }
  const validUser = safeEqual(username.trim(), expected.username);
  const validPass = safeEqual(password, expected.password);
  return { valid: validUser && validPass, configured: true };
}

export function createSessionToken(username: string): string {
  const payload = JSON.stringify({
    u: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string | undefined): AdminSession {
  if (!token || !token.includes(".")) {
    return { authenticated: false };
  }

  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) {
    return { authenticated: false };
  }

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  if (!safeEqual(signature, expectedSig)) {
    return { authenticated: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!parsed.u || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { authenticated: false };
    }
    return { authenticated: true, username: parsed.u };
  } catch {
    return { authenticated: false };
  }
}

export async function getAdminSession(): Promise<AdminSession> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
