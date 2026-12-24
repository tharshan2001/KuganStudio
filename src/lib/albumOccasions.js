import { getStored } from "@/lib/content/store";

// The occasions are the photo shoot names, so albums and the booking form agree
export const albumOccasions = async () => (await getStored("shoots")).items.map((item) => item.name);
