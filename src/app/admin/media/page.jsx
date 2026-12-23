import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import DeleteFileButton from "@/components/admin/DeleteFileButton";
import { imageBucket } from "@/lib/images";
import { mediaUse } from "@/lib/media";

export default async function MediaPage() {
  await requireAdminPage();
  const files = await (await imageBucket()).find().sort({ uploadDate: -1 }).toArray();
  const { now, earlier } = await mediaUse();

  return (
    <>
      <PageHeader title="Media library" description="Every photo and video you have uploaded. A file the website is showing cannot be deleted." />
      {!files.length && <p className="card text-sm text-gray-500">Nothing uploaded yet.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {files.map((file) => {
          const id = String(file._id);
          const url = `/api/images/${id}`;
          const places = [...(now.get(id) ?? [])];
          return (
            <li key={id} className="card flex flex-col gap-2 p-3 text-sm">
              <a href={url} target="_blank" rel="noreferrer" className="block aspect-[4/3] overflow-hidden rounded bg-gray-100">
                {file.metadata?.contentType === "video/mp4" ? (
                  <video src={url} muted preload="metadata" className="h-full w-full object-contain" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- the whole file at its own shape
                  <img src={url} alt={file.filename} loading="lazy" className="h-full w-full object-contain" />
                )}
              </a>
              <p className="truncate font-medium text-gray-900">{file.filename}</p>
              <p className="text-gray-500">{Math.max(1, Math.round(file.length / 1024)).toLocaleString("en-LK")} KB</p>
              <p className="text-gray-500">{places.length ? `Used in: ${places.join(", ")}` : "Not used on the website"}</p>
              {!places.length && <DeleteFileButton id={id} name={file.filename} earlier={earlier.has(id)} />}
            </li>
          );
        })}
      </ul>
    </>
  );
}
