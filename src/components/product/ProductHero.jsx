import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { getContent } from "@/lib/content/store";

export default async function ProductHero() {
  const { storeTitle, storeLead, storePhoto } = await getContent("pages");

  return (
    <PageIntro title={storeTitle} lead={storeLead}>
      <div className="photo-zoom w-full overflow-hidden rounded-xl md:w-1/2">
        <Image
          src={storePhoto.src}
          alt={storePhoto.alt}
          width={1200}
          height={487}
          style={{ objectPosition: `${storePhoto.x}% ${storePhoto.y}%` }}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[705/286] h-auto w-full object-cover"
          priority
        />
      </div>
    </PageIntro>
  );
}
