import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import MugModel from "@/lib/model/MugModel";
import PageHeader from "@/components/admin/PageHeader";
import MugForm from "@/components/admin/MugForm";

export default async function EditMugPage({ params }) {
  await requireAdminPage();
  const { id } = await params;
  await connectDB();
  const mug = mongoose.isValidObjectId(id) && (await MugModel.findById(id).lean());
  if (!mug) notFound();
  const { name, price, description, image, inStock } = mug;
  const { x, y, w, h, bend } = mug.area;
  return (
    <>
      <PageHeader title={name} />
      <MugForm mug={{ id, name, price, description, image, inStock, area: { x, y, w, h, bend } }} />
    </>
  );
}
