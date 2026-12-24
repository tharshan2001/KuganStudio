import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import AlbumForm from "@/components/admin/AlbumForm";
import { MAX_SPREADS } from "@/lib/albums";
import { albumOccasions } from "@/lib/albumOccasions";

export default async function NewAlbumPage() {
  await requireAdminPage();
  return (
    <>
      <PageHeader title="Add album" description="Export each spread from Photoshop as a JPG first." />
      <AlbumForm occasions={await albumOccasions()} max={MAX_SPREADS} />
    </>
  );
}
