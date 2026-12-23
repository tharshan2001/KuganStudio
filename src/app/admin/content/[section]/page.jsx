import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import ContentForm from "@/components/admin/ContentForm";
import Versions from "@/components/admin/Versions";
import { connectDB } from "@/lib/mongodb";
import ContentModel from "@/lib/model/ContentModel";
import { builtins } from "@/lib/content/builtins";
import { defaults } from "@/lib/content/defaults";
import { sections } from "@/lib/content/schema";
import { getStored } from "@/lib/content/store";

// When each kept version was saved, newest first
async function savedTimes(key) {
  try {
    await connectDB();
    const doc = await ContentModel.findOne({ key }).lean();
    return doc ? { saved: true, times: doc.history.map((entry) => new Date(entry.savedAt).toISOString()).reverse() } : null;
  } catch {
    return null;
  }
}

export default async function ContentPage({ params }) {
  await requireAdminPage();
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();

  const versions = await savedTimes(section);

  return (
    <>
      <PageHeader title={sections[section].title} description={sections[section].description} />
      <ContentForm key={section} section={section} initial={await getStored(section)} originals={defaults[section]} builtins={builtins} />
      {versions && <Versions key={`${section}-versions`} section={section} times={versions.times} />}
    </>
  );
}
