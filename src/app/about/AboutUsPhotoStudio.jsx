import Image from "next/image";
import portrait from "@/assets/caro3.jpeg";
import { AdjustmentsHorizontalIcon, CameraIcon, PhotoIcon } from "@heroicons/react/24/outline";

const features = [
  { title: "We know the rituals", description: "Weddings and puberty ceremonies move quickly. We know what comes next and where to stand.", icon: CameraIcon },
  { title: "Natural colour", description: "Skin, silk and gold are edited to look as they did on the day.", icon: AdjustmentsHorizontalIcon },
  { title: "Print to frame", description: "Albums, prints, cups and frames are finished here, so one visit covers it all.", icon: PhotoIcon },
];

export default function AboutUsPhotoStudio() {
  return (
    <section className="container-page section-compact">
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="photo-zoom w-full self-start overflow-hidden rounded-xl lg:w-1/2">
          <Image
            src={portrait}
            alt="A mother lifting her laughing child in a garden"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-square h-auto w-full object-cover"
          />
        </div>

        <div className="w-full lg:w-1/2">
          <h2 className="title-section">Your family&apos;s days, kept well</h2>
          <p className="eyebrow mt-3">Shoot · Print · Frame</p>
          <p className="text-lead mt-4">
            From a first birthday to a wedding, we photograph the people you will
            want to look back on. We also take passport photos, print from your
            phone and frame the picture you choose.
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {features.map(({ title, description, icon: Icon }) => (
              <div key={title} className="flex items-start gap-4">
                <Icon className="h-7 w-7 shrink-0 text-accent" />
                <div>
                  <h3 className="title-card">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
