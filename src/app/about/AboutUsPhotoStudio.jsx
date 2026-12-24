import Image from "next/image";
import { AdjustmentsHorizontalIcon, CameraIcon, PhotoIcon } from "@heroicons/react/24/outline";

// Icons are given to the strengths in turn
const icons = [CameraIcon, AdjustmentsHorizontalIcon, PhotoIcon];

export default function AboutUsPhotoStudio({ content }) {
  const { photo, heading, eyebrow, intro, features } = content;

  return (
    <section className="container-page section-compact">
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="photo-zoom w-full self-start overflow-hidden rounded-xl lg:w-1/2">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={1200}
            height={1200}
            style={{ objectPosition: `${photo.x}% ${photo.y}%` }}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-square h-auto w-full object-cover"
          />
        </div>

        <div className="w-full lg:w-1/2">
          <h2 className="title-section">{heading}</h2>
          {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
          <p className="text-lead mt-4 whitespace-pre-line">{intro}</p>

          <div className="mt-8 flex flex-col gap-6">
            {features.map(({ title, description }, i) => {
              const Icon = icons[i % icons.length];
              return (
              <div key={i} className="flex items-start gap-4">
                <Icon className="h-7 w-7 shrink-0 text-accent" />
                <div>
                  <h3 className="title-card">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{description}</p>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
