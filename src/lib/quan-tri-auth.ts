import crypto from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const QUAN_TRI_COOKIE = "khoatom_quantri_session";
// SHA-256 hex digest of the configured Quản trị portal password
const DEFAULT_PASSWORD_SHA256 = "b68cacbadaee450b8a8ce2dd44842f1de03ee9993ad97b5e99dea64ef93960ba";

function getSigningSecret(): Uint8Array {
  const secret =
    process.env.QUAN_TRI_AUTH_SECRET ||
    process.env.AUTH_SECRET ||
    "khoatom-quantri-portal-signing-key-2026";
  return new TextEncoder().encode(secret);
}

export function verifyQuanTriPassword(inputPassword: string): boolean {
  const candidate = inputPassword.trim();
  if (!candidate) return false;

  const envPlain = process.env.QUAN_TRI_PASSWORD?.trim();
  const expectedHash = envPlain
    ? crypto.createHash("sha256").update(envPlain, "utf8").digest()
    : Buffer.from(
        process.env.QUAN_TRI_PASSWORD_HASH?.trim() || DEFAULT_PASSWORD_SHA256,
        "hex",
      );

  const actualHash = crypto.createHash("sha256").update(candidate, "utf8").digest();
  if (expectedHash.length !== actualHash.length) return false;
  return crypto.timingSafeEqual(expectedHash, actualHash);
}

export async function createQuanTriSession() {
  const token = await new SignJWT({ scope: "quan-tri" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSigningSecret());

  const cookieStore = await cookies();
  cookieStore.set(QUAN_TRI_COOKIE, token, {
    httpOnly: true,
    secure: process.env.VERCEL === "1" || process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function destroyQuanTriSession() {
  const cookieStore = await cookies();
  cookieStore.delete(QUAN_TRI_COOKIE);
}

export async function isQuanTriAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(QUAN_TRI_COOKIE)?.value;
  if (!token) return false;

  try {
    const { payload } = await jwtVerify(token, getSigningSecret());
    return payload.scope === "quan-tri";
  } catch {
    return false;
  }
}
