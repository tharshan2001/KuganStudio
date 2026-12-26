// src/app/(admin)/frames/new/page.jsx
import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import FrameForm from "@/components/admin/FrameForm";

export default async function NewFramePage() {
  await requireAdminPage();
  return (
    <>
      <PageHeader title="Add frame" />
      <FrameForm />
    </>
  );
}
