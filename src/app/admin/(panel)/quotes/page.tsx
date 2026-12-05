import { loadAdminItems } from "@/lib/admin-models";
import { QuotesCrmClient, type QuoteRow } from "@/components/admin/QuotesCrmClient";

export default async function AdminQuotesPage() {
  const raw = await loadAdminItems("quotes");
  const initialItems: QuoteRow[] = raw.map((q) => ({
    id: String(q.id),
    fullName: String(q.fullName ?? ""),
    phone: String(q.phone ?? ""),
    email: q.email ? String(q.email) : null,
    company: q.company ? String(q.company) : null,
    address: q.address ? String(q.address) : null,
    capacity: q.capacity ? String(q.capacity) : null,
    message: q.message ? String(q.message) : null,
    status: String(q.status ?? "new"),
    createdAt: q.createdAt instanceof Date ? q.createdAt.toISOString() : String(q.createdAt ?? new Date().toISOString()),
  }));

  return <QuotesCrmClient initialItems={initialItems} />;
}
