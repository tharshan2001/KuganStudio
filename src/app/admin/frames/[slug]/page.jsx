import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import PageHeader from "@/components/admin/PageHeader";
import FrameForm from "@/components/admin/FrameForm";

export default async function EditFramePage({ params }) {
  await requireAdminPage();
  const { slug } = await params;
  await connectDB();
  const frame = await FrameModel.findOne({ slug }).lean();
  if (!frame) notFound();

  // Client components only accept plain values (no ObjectId or Date)
  return (
    <>
      <PageHeader title="Edit frame" description={frame.name} />
      <FrameForm frame={JSON.parse(JSON.stringify(frame))} />
    </>
  );
}
