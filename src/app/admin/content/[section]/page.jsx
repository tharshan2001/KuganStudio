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
import { pageContent } from "@/lib/content/pages";

// When the content was last saved, and each kept version, newest first
async function history(key) {
  try {
    await connectDB();
    const doc = await ContentModel.findOne({ key }).lean();
    return {
      version: doc?.updatedAt?.toISOString() ?? "",
      times: doc ? doc.history.map((entry) => new Date(entry.savedAt).toISOString()).reverse() : null,
    };
  } catch {
    return { version: "", times: null };
  }
}

export default async function ContentPage({ params, searchParams }) {
  await requireAdminPage();
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();

  const { version, times } = await history(section);
  const { values, windows } = pageContent(section, await getStored(section), await searchParams);
  // A different page of a list starts the form afresh
  const at = Object.values(windows).map((page) => page.skip).join("-");

  return (
    <>
      <PageHeader title={sections[section].title} description={sections[section].description} />
      <ContentForm key={`${section}-${at}`} section={section} initial={values} windows={windows} version={version} originals={defaults[section]} builtins={builtins} />
      {times && <Versions key={`${section}-versions`} section={section} times={times} />}
    </>
  );
}
