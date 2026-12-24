import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import PageHeader from "@/components/admin/PageHeader";
import AlbumForm from "@/components/admin/AlbumForm";
import { MAX_SPREADS } from "@/lib/albums";
import { albumOccasions } from "@/lib/albumOccasions";

export default async function EditAlbumPage({ params }) {
  await requireAdminPage();
  const { id } = await params;
  await connectDB();
  const album = mongoose.isValidObjectId(id) && (await AlbumModel.findById(id).lean());
  if (!album) notFound();
  const { title, occasion, spreads, cover, published, consent } = album;
  return (
    <>
      <PageHeader title={title} />
      <AlbumForm album={{ id, title, occasion, spreads, cover, published, consent }} occasions={await albumOccasions()} max={MAX_SPREADS} />
    </>
  );
}
