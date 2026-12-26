import Link from "next/link";
import Photo from "@/components/Photo";

export default function AlbumCards({ albums }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {albums.map((album) => (
        <li key={String(album._id)}>
          <Link href={`/albums/${album.slug}`} className="group block">
            <span className="photo-zoom relative block aspect-[3/2] overflow-hidden rounded-xl bg-gray-100">
              <Photo src={album.cover} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </span>
            <span className="title-card mt-3 block group-hover:text-brand">{album.title}</span>
            {album.occasion && <span className="block text-sm text-gray-600">{album.occasion}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
