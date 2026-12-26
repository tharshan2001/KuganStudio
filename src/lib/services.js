import { BookOpenIcon, CameraIcon, GiftIcon, IdentificationIcon, PhotoIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { lines, priceRows, rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import { hasAlbums } from "@/lib/albums";

// Which icon, button and detail page each service has. The words and prices come from admin.
const layout = [
  { id: "shoots", icon: CameraIcon, page: "/shoots", action: ["Book a date", "/book"] },
  { id: "passport", icon: IdentificationIcon, page: "/passport-photos", action: ["How it works", "/passport-photos"] },
  { id: "prints", icon: PrinterIcon, page: "/services/prints", action: ["Order prints", "/printing#photos"] },
  { id: "cups", icon: GiftIcon, page: "/services/cups", action: ["Order cups", "/printing#cups"] },
  { id: "frames", icon: PhotoIcon, page: "/services/frames", action: ["Browse frames", "/store"] },
  { id: "albums", icon: BookOpenIcon, page: "/services/albums", action: ["See our albums", "/albums"] },
];

// Photo shoots and passport photos already have pages of their own
export const SERVICE_PAGES = layout.filter((item) => item.page.startsWith("/services/")).map((item) => item.id);

export async function getServices() {
  const content = await getContent("services");
  const prices = await getContent("prices");
  const packages = await getContent("packages");
  const albums = await hasAlbums();
  const rows = {
    // Shoots are priced as packages
    shoots: packages.items.map(({ name, price }) => [name, price]),
    passport: [["Passport photo with acknowledgement note", rupees(prices.passport)]],
    prints: priceRows(prices.photos),
    cups: priceRows(prices.cups),
    frames: priceRows(prices.frames),
    albums: priceRows(prices.albums),
  };
  const services = layout.map((item) => ({
    ...item,
    name: content[`${item.id}Name`],
    card: content[`${item.id}Card`],
    text: content[`${item.id}Text`],
    photo: content[`${item.id}Photo`],
    prices: rows[item.id],
    // With no published album there is nothing to see yet
    ...(item.id === "albums" && !albums && { action: ["Ask about an album", "/contact"] }),
    points: [
      ...lines(content[`${item.id}Points`]),
      // Frame timing and delivery are kept with the frame prices
      ...(item.id === "frames" ? [`Ready in ${prices.frameLeadTime}`, prices.frameDelivery].filter(Boolean) : []),
    ],
  }));
  return { content, services };
}
