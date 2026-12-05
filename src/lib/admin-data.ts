/** Loại bỏ trường chỉ đọc trước khi create/update Prisma. */
export function sanitizeAdminBody(body: Record<string, unknown>) {
  const data = { ...body };
  delete data.id;
  delete data.createdAt;
  delete data.updatedAt;
  return data;
}
