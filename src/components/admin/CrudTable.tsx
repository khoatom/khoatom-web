"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Loader2, Plus, Pencil, Trash2, Save, X, Search } from "lucide-react";
import { adminFetch } from "@/lib/admin-fetch";
import { uploadAdminImage, validateUploadFile } from "@/lib/upload-image";

type Field = {
  key: string;
  label: string;
  type?: "text" | "number" | "textarea" | "boolean" | "image";
};

function normalizeForm(fields: Field[], form: Record<string, unknown>) {
  const data = { ...form };
  fields.forEach((f) => {
    if (f.type === "number" && data[f.key] !== undefined && data[f.key] !== "") {
      data[f.key] = Number(data[f.key]);
    }
    if (f.type === "boolean") data[f.key] = Boolean(data[f.key]);
  });
  return data;
}

export function CrudTable({
  model,
  title,
  fields,
  defaults = {},
  initialItems = [],
}: {
  model: string;
  title: string;
  fields: Field[];
  defaults?: Record<string, unknown>;
  initialItems?: Record<string, unknown>[];
}) {
  const [items, setItems] = useState<Record<string, unknown>[]>(initialItems);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>(defaults);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      fields.some((f) => String(item[f.key] ?? "").toLowerCase().includes(q)),
    );
  }, [items, fields, searchQuery]);

  const flash = useCallback((type: "ok" | "err", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  }, []);

  function startCreate() {
    setCreating(true);
    setEditing(null);
    setForm({ ...defaults });
    setMessage(null);
  }

  function startEdit(item: Record<string, unknown>) {
    setEditing(item);
    setCreating(false);
    setForm({ ...item });
    setMessage(null);
  }

  async function save() {
    const url = editing ? `/api/admin/${model}/${editing.id}` : `/api/admin/${model}`;
    const method = editing ? "PUT" : "POST";
    const data = normalizeForm(fields, form);

    setSaving(true);
    setMessage(null);
    const { ok, data: result } = await adminFetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!ok) {
      flash("err", String(result.error || "Lưu thất bại."));
      setSaving(false);
      return;
    }
    const saved = result as Record<string, unknown>;
    setItems((prev) => {
      if (editing) return prev.map((i) => (i.id === saved.id ? saved : i));
      return [...prev, saved];
    });
    flash("ok", "Đã lưu.");
    setCreating(false);
    setEditing(null);
    setSaving(false);
  }

  async function remove(id: string) {
    if (!confirm("Xóa mục này?")) return;
    const prev = items;
    setDeletingId(id);
    setItems((list) => list.filter((i) => String(i.id) !== id));
    const { ok } = await adminFetch(`/api/admin/${model}/${id}`, { method: "DELETE" });
    if (!ok) {
      setItems(prev);
      flash("err", "Xóa thất bại.");
      setDeletingId(null);
      return;
    }
    flash("ok", "Đã xóa.");
    setDeletingId(null);
  }

  async function uploadImage(file: File, key: string) {
    const invalid = validateUploadFile(file);
    if (invalid) {
      flash("err", invalid);
      return;
    }
    setUploading(true);
    setMessage(null);
    try {
      const url = await uploadAdminImage(file);
      setForm((f) => ({ ...f, [key]: url }));
      flash("ok", "Đã tải ảnh. Bấm «Lưu» để áp dụng.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Upload ảnh thất bại.");
    } finally {
      setUploading(false);
    }
  }

  const showForm = creating || editing;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-black text-khoatom-blue">{title}</h1>
        <button
          type="button"
          onClick={startCreate}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
        >
          <Plus className="h-4 w-4" /> Thêm mới
        </button>
      </div>

      {message && (
        <p
          className={`mb-4 rounded-lg px-4 py-2 text-sm ${
            message.type === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      {showForm && (
        <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-sm font-medium">{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    rows={4}
                  />
                ) : field.type === "boolean" ? (
                  <input
                    type="checkbox"
                    checked={Boolean(form[field.key])}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })}
                  />
                ) : field.type === "image" ? (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading || saving}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void uploadImage(f, field.key);
                        e.target.value = "";
                      }}
                    />
                    {uploading ? (
                      <p className="mt-1 text-xs text-gray-500">Đang tải ảnh lên (hỗ trợ tới 50MB)…</p>
                    ) : null}
                    {form[field.key] ? (
                      <div className="mt-2">
                        <p className="mb-1 break-all text-xs text-gray-500">{String(form[field.key])}</p>
                        <div className="relative h-24 w-40 overflow-hidden rounded border bg-gray-50">
                          <Image src={String(form[field.key])} alt="Preview" fill className="object-contain" unoptimized />
                        </div>
                      </div>
                    ) : (
                      <p className="mt-1 text-xs text-amber-700">Chọn file → Lưu.</p>
                    )}
                  </div>
                ) : (
                  <input
                    type={field.type === "number" ? "number" : "text"}
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => void save()}
              disabled={uploading || saving}
              className="inline-flex items-center gap-1 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? "Đang lưu…" : "Lưu"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setCreating(false);
                setEditing(null);
                setMessage(null);
              }}
              className="rounded-lg border px-4 py-2 text-sm disabled:opacity-60"
            >
              <X className="inline h-4 w-4" /> Hủy
            </button>
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Tìm nhanh trong ${title.toLowerCase()}...`}
            className="w-full rounded-lg border bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>
        <span className="text-xs text-gray-500">
          Hiển thị {filteredItems.length} / {items.length} mục
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {fields.slice(0, 4).map((f) => (
                <th key={f.key} className="px-4 py-3 text-left font-semibold">
                  {f.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={fields.slice(0, 4).length + 1} className="px-4 py-8 text-center text-gray-500">
                  {items.length === 0
                    ? "Chưa có mục nào. Bấm «Thêm mới» để tạo."
                    : "Không tìm thấy mục nào khớp từ khóa."}
                </td>
              </tr>
            ) : null}
            {filteredItems.map((item) => {
              const id = String(item.id);
              const isDeleting = deletingId === id;
              return (
                <tr key={id} className={`border-t ${isDeleting ? "opacity-40" : ""}`}>
                  {fields.slice(0, 4).map((f) => (
                    <td key={f.key} className="max-w-[200px] truncate px-4 py-3">
                      {f.type === "image" && item[f.key] ? (
                        <span className="text-green-700">✓ có ảnh</span>
                      ) : f.type === "boolean" ? (
                        item[f.key] ? "✓" : "—"
                      ) : (
                        String(item[f.key] ?? "")
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      disabled={saving || isDeleting}
                      onClick={() => startEdit(item)}
                      className="rounded p-1 text-khoatom-blue hover:bg-blue-50 disabled:opacity-40"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={saving || isDeleting}
                      onClick={() => void remove(id)}
                      className="ml-1 rounded p-1 text-red-600 hover:bg-red-50 disabled:opacity-40"
                    >
                      {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
