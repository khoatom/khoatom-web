import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { requireAdminApi } from "@/lib/admin-api";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const { admin, error } = await requireAdminApi();
  if (error || !admin) return error ?? NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ error: "Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới." }, { status: 400 });
  }
  if (newPassword.length < 8) {
    return NextResponse.json({ error: "Mật khẩu mới phải có tối thiểu 8 ký tự." }, { status: 400 });
  }
  if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
    return NextResponse.json({ error: "Mật khẩu mới phải bao gồm cả chữ cái và chữ số." }, { status: 400 });
  }
  if (newPassword === "admin123" || newPassword === "12345678") {
    return NextResponse.json({ error: "Không được sử dụng mật khẩu yếu mặc định." }, { status: 400 });
  }

  const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Mật khẩu hiện tại không chính xác." }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.admin.update({
    where: { id: admin.id },
    data: { passwordHash },
  });

  await createSession(admin.id, admin.email);
  return NextResponse.json({ ok: true });
}
