import { NextResponse } from "next/server";
import {
  createQuanTriSession,
  destroyQuanTriSession,
  isQuanTriAuthenticated,
  verifyQuanTriPassword,
} from "@/lib/quan-tri-auth";

type AttemptRecord = { count: number; resetAt: number };
const ATTEMPTS = new Map<string, AttemptRecord>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for") || "";
  return fwd.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function GET() {
  const ok = await isQuanTriAuthenticated();
  return NextResponse.json({ authenticated: ok });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const password = typeof body.password === "string" ? body.password : "";

  if (!password.trim()) {
    return NextResponse.json(
      { error: "Vui lòng nhập mật khẩu đăng nhập Quản trị." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const now = Date.now();
  const record = ATTEMPTS.get(ip);
  if (record && now < record.resetAt && record.count >= MAX_ATTEMPTS) {
    const minsLeft = Math.max(1, Math.ceil((record.resetAt - now) / 60000));
    return NextResponse.json(
      { error: `Nhập sai quá nhiều lần. Vui lòng thử lại sau ${minsLeft} phút.` },
      { status: 429 },
    );
  }

  if (!verifyQuanTriPassword(password)) {
    if (!record || now >= record.resetAt) {
      ATTEMPTS.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    } else {
      record.count += 1;
    }
    return NextResponse.json(
      { error: "Mật khẩu Quản trị không đúng. Vui lòng kiểm tra lại." },
      { status: 401 },
    );
  }

  ATTEMPTS.delete(ip);
  await createQuanTriSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await destroyQuanTriSession();
  return NextResponse.json({ ok: true });
}
