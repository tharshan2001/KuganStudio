import { getImageProps } from "next/image";

// The masonry draws plain images, so give it the resized copy of each photo
export const galleryTiles = (items) =>
  items.map(({ image }, i) => ({
    id: i,
    img: getImageProps({ src: image.src, alt: "", width: 600, height: 400 }).props.src,
    alt: image.alt,
  }));
