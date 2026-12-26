import Image from "next/image";

// A frame photo that fills its (position: relative) parent. Only photos stored
// on this site are resized; an external address is shown as it is.
export default function Photo({ src, alt, sizes, ...props }) {
  if (!src) return <div className="absolute inset-0 bg-gray-100" />;
  return <Image src={src} alt={alt} sizes={sizes} fill unoptimized={!src.startsWith("/")} {...props} />;
}
