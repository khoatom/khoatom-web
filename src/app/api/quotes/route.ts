import { after, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

async function notifyNewLead(quote: {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  company: string | null;
  address: string | null;
  capacity: string | null;
  message: string | null;
}) {
  const text = [
    "🔔 YÊU CẦU TƯ VẤN / BÁO GIÁ MỚI — KHOATOM.IO.VN",
    `• Khách hàng: ${quote.fullName}`,
    `• SĐT/Zalo: ${quote.phone}`,
    quote.company ? `• Công ty: ${quote.company}` : null,
    quote.email ? `• Email: ${quote.email}` : null,
    quote.address ? `• Địa chỉ: ${quote.address}` : null,
    quote.capacity ? `• Công suất/Gói: ${quote.capacity}` : null,
    quote.message ? `• Ghi chú: ${quote.message}` : null,
    "→ Xem tại: https://www.khoatom.io.vn/admin/quotes",
  ]
    .filter(Boolean)
    .join("\n");

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChatId) {
    try {
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text }),
      });
    } catch {
      // Không làm gián đoạn phản hồi khách hàng nếu webhook lỗi
    }
  }

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "new_quote", quote, text }),
      });
    } catch {
      // Ignore webhook failure
    }
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const address = typeof body.address === "string" ? body.address.trim() : "";
  const capacity = typeof body.capacity === "string" ? body.capacity.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!fullName || !phone) {
    return NextResponse.json({ error: "Họ tên và số điện thoại là bắt buộc." }, { status: 400 });
  }

  const quote = await prisma.quoteRequest.create({
    data: {
      fullName,
      phone,
      email: email || null,
      company: company || null,
      address: address || null,
      capacity: capacity || null,
      message: message || null,
    },
  });

  after(() => notifyNewLead(quote));
  return NextResponse.json({ ok: true, id: quote.id });
}
