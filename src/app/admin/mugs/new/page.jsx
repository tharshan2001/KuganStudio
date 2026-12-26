import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import MugForm from "@/components/admin/MugForm";

export default async function NewMugPage() {
  await requireAdminPage();
  return (
    <>
      <PageHeader title="Add mug" />
      <MugForm />
    </>
  );
}
