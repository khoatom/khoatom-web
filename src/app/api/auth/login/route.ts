import { NextResponse } from "next/server";
import { createSession, verifyLogin } from "@/lib/auth";

type RateRecord = { count: number; resetAt: number };
const LOGIN_ATTEMPTS = new Map<string, RateRecord>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 phút

function getClientKey(request: Request, email: string) {
  const fwd = request.headers.get("x-forwarded-for") || "";
  const ip = fwd.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `${ip}::${email.toLowerCase()}`;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json({ error: "Email và mật khẩu bắt buộc" }, { status: 400 });
  }

  const key = getClientKey(request, email);
  const now = Date.now();
  const existing = LOGIN_ATTEMPTS.get(key);
  if (existing && now < existing.resetAt && existing.count >= MAX_ATTEMPTS) {
    const minsLeft = Math.max(1, Math.ceil((existing.resetAt - now) / 60000));
    return NextResponse.json(
      { error: `Quá nhiều lần đăng nhập sai. Vui lòng thử lại sau ${minsLeft} phút.` },
      { status: 429 },
    );
  }

  const admin = await verifyLogin(email, password);
  if (!admin) {
    if (!existing || now >= existing.resetAt) {
      LOGIN_ATTEMPTS.set(key, { count: 1, resetAt: now + WINDOW_MS });
    } else {
      existing.count += 1;
    }
    return NextResponse.json({ error: "Sai email hoặc mật khẩu" }, { status: 401 });
  }

  LOGIN_ATTEMPTS.delete(key);
  await createSession(admin.id, admin.email);
  return NextResponse.json({ ok: true, name: admin.name });
}
