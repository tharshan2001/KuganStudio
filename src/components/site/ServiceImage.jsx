import Image from "next/image";
import cups from "@/assets/services/cups.jpg";
import frames from "@/assets/services/frames.jpg";
import passport from "@/assets/services/passport.jpg";
import prints from "@/assets/services/prints.jpg";

// Mock-ups and a stand-in camera photo. Swap in real photos of the studio's work when you have them.
const images = {
  passport: [passport, "A photographer looking through a camera"],
  prints: [prints, "Mock-up of photo prints in several sizes on a table"],
  photos: [prints, "Mock-up of photo prints in several sizes on a table"],
  cups: [cups, "Mock-up of a mug printed with a photo of a mother and child"],
  frames: [frames, "Mock-up of three framed photos on a wall"],
};

export default function ServiceImage({ id, priority = false, className = "rounded-xl", sizes = "(min-width: 768px) 50vw, 100vw" }) {
  const [src, alt] = images[id];
  return (
    <Image
      src={src}
      alt={alt}
      priority={priority}
      sizes={sizes}
      className={`h-auto w-full ${className}`}
    />
  );
}
