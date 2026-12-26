import Image from "next/image";

// A service's photo, cropped to the 3:2 shape all four share
export default function ServiceImage({ photo, priority = false, className = "rounded-xl", sizes = "(min-width: 768px) 50vw, 100vw" }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={1200}
      height={800}
      priority={priority}
      sizes={sizes}
      style={{ objectPosition: `${photo.x}% ${photo.y}%` }}
      className={`aspect-[3/2] h-auto w-full object-cover ${className}`}
    />
  );
}
