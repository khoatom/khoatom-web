import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminServicesPage() {
  const initialItems = await loadAdminItems("services");
  return (
    <CrudTable
      model="services"
      title="Dịch vụ"
      defaults={{ active: true, icon: "home", sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "title", label: "Tiêu đề" },
        { key: "description", label: "Mô tả", type: "textarea" },
        { key: "icon", label: "Icon (home/sun/wrench/monitor/sparkles/building/factory/hammer/zap/shield)" },
        { key: "imageUrl", label: "Ảnh", type: "image" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
