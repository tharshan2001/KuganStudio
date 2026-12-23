import wedding from "@/assets/img2.jpeg";
import ceremony from "@/assets/caro2.jpeg";
import birthday from "@/assets/img1.jpeg";
import child from "@/assets/caro3.jpeg";
import preShoot from "@/assets/img4.jpeg";
import family from "@/assets/caro1.jpeg";
import reception from "@/assets/caro4.jpeg";
import temple from "@/assets/img3.jpeg";

// Empty contact details and social links are left off the site. The site also
// stays out of search results until `phone` is filled in.
export const studio = {
  name: "Kugan Studio",
  town: "Chavakachcheri",
  since: "", // year the studio opened, e.g. "2015"
  phone: "", // as customers dial it
  whatsapp: "", // digits only, with country code and no "+"
  email: "",
  address: "Kandy Road, Chavakachcheri, Jaffna",
  hours: "Monday to Saturday, 8.30 am to 6.30 pm. Sunday by appointment.",
  mapQuery: "Chavakachcheri, Sri Lanka",
  socials: [], // { label: "Facebook", href: "https://www.facebook.com/your-page" }
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Shoots", href: "/shoots" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Packages", href: "/packages" },
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerItems = [
  { label: "Book a date", href: "/book" },
  { label: "Passport photos", href: "/passport-photos" },
  { label: "Printing", href: "/printing" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

// Photo shoots. The booking form offers these names.
export const services = [
  { name: "Weddings", image: wedding, text: "Photo and video from getting ready to the last blessing, with a highlight film and album." },
  { name: "Puberty ceremonies", image: ceremony, text: "Portraits in each saree, the rituals in order, and family groups with every side." },
  { name: "Birthdays", image: birthday, text: "First birthdays and family parties, at home or in a hall, including the cake and guests." },
  { name: "Baby shoots", image: child, text: "Unhurried sessions for newborns and toddlers, in the studio or in your garden." },
  { name: "Events", image: family, text: "Temple festivals, school functions, openings and community gatherings." },
  { name: "Custom shoots", image: preShoot, text: "Pre-shoots by the lagoon or a temple, portraits, products or your own idea." },
];

export const printing = [
  {
    id: "photos",
    title: "Photo printing",
    text: "Glossy or matte prints from your phone, camera or an old original.",
    prices: [["4 × 6 in", "Rs. 60"], ["5 × 7 in", "Rs. 120"], ["8 × 10 in", "Rs. 300"], ["A4", "Rs. 350"], ["12 × 18 in", "Rs. 900"]],
  },
  {
    id: "cups",
    title: "Cup printing",
    text: "Your photo, names or a message on a mug. Good for birthdays and gifts.",
    prices: [["White mug", "Rs. 900"], ["Colour-inside mug", "Rs. 1,100"], ["Magic mug (photo appears when hot)", "Rs. 1,500"]],
  },
];

export const gallery = [
  { image: wedding, category: "Weddings", alt: "Family showering a couple with flowers during their wedding" },
  { image: reception, category: "Weddings", alt: "A couple facing each other in front of a wall of flowers" },
  { image: ceremony, category: "Ceremonies", alt: "A bride in a red and gold sari with flowers in her hair" },
  { image: family, category: "Ceremonies", alt: "A family sharing a ceremony in front of banana leaves" },
  { image: birthday, category: "Birthdays", alt: "A couple with their baby at a first birthday party" },
  { image: child, category: "Baby", alt: "A mother lifting her laughing child in a garden" },
  { image: preShoot, category: "Custom", alt: "A couple splashing water on rocks in a river" },
  { image: temple, category: "Custom", alt: "A couple holding hands in front of a temple tower" },
];

export const packages = [
  { name: "Basic", price: "Rs. 45,000", includes: ["Up to 5 hours", "1 photographer", "150 edited photos", "Online photo link", "One 8 × 12 framed photo"] },
  { name: "Standard", price: "Rs. 95,000", includes: ["Up to 9 hours", "Photographer and videographer", "300 edited photos", "4-minute highlight film", "30-page album", "One 12 × 18 framed photo"] },
  { name: "Premium", price: "Rs. 165,000", includes: ["Full day", "2 photographers and videographer", "500 edited photos", "Highlight film and full video", "40-page premium album", "One 16 × 24 framed photo", "Pre-shoot session"] },
];

// Only reviews marked genuine: true are shown. Replace these placeholders with
// customers' own words, used with their permission.
export const reviews = [
  { name: "Sample customer", event: "Wedding", genuine: false, text: "They kept up with every ritual without asking anyone to repeat it. Our parents cried when they saw the album." },
  { name: "Sample customer", event: "First birthday", genuine: false, text: "Our son would not sit still, and they were patient the whole evening. The photos look so natural." },
  { name: "Sample customer", event: "Photo frame", genuine: false, text: "I sent an old family photo on WhatsApp. They cleaned it up, framed it and had it ready the same week." },
];

export const team = [
  { role: "Lead photographer", text: "Plans each shoot with the family and covers the main ceremony." },
  { role: "Videographer", text: "Films the day and edits the highlight film." },
  { role: "Editing and albums", text: "Retouches the photos and lays out every album." },
  { role: "Printing and framing", text: "Prints photos and cups, and finishes frames by hand." },
];

export const frameOrder = {
  sizePrices: [
    { size: "6 × 8 in", price: 950 },
    { size: "8 × 12 in", price: 1650 },
    { size: "12 × 18 in", price: 3200 },
    { size: "16 × 24 in", price: 5500 },
  ],
  leadTime: "3 to 5 working days",
  delivery: "Collect from the studio, or ask us about local delivery.",
};

export const faqs = [
  {
    group: "Ordering frames, prints and cups",
    items: [
      ["How do I order?", "Bring your photo to the studio on a phone or pen drive and tell us the size."],
      ["Will I see it before it is made?", "Yes. For frames and cups we send a preview and start only after you approve it."],
      ["How do I pay?", "Half in advance by bank transfer or cash, and the balance when you collect."],
      ["How long does it take?", "Small prints are often ready the same day. Frames and cups take 2 to 5 working days."],
      ["Can you repair an old photo?", "Usually, yes. Bring the original and we will tell you what can be restored before we start."],
      ["Can I change or cancel?", "Changes are free before printing. Personalised items cannot be returned unless they are damaged or wrong."],
    ],
  },
  {
    group: "Booking a shoot",
    items: [
      ["How early should I book?", "Two to three months for weddings and puberty ceremonies, especially on auspicious dates. A week is often enough for birthdays."],
      ["Is an advance needed?", "Yes. An advance confirms your date, and we note it against the package you choose."],
      ["When do I get my photos?", "A first selection online within a week, then the full set. Albums follow after you choose the pages."],
      ["Do you travel outside Chavakachcheri?", "Yes, across the Jaffna peninsula. Travel further away is charged."],
    ],
  },
  {
    group: "Passport photos",
    items: [
      ["Do I need an appointment?", "No. Walk in during opening hours."],
      ["Do I get a printed copy?", "No. The photo is sent online and you receive a Studio Acknowledgement Note."],
      ["How long is it valid?", "Six months from the day it is taken."],
      ["Do you handle the passport application?", "No. We take the photo and give you the note. You apply to the Department of Immigration yourself."],
    ],
  },
];

// The studio only takes the photo and gives the acknowledgement note.
// Price confirmed by the studio.
export const passportPhoto = {
  price: "Rs. 400",
  officialUrl: "https://www.immigration.gov.lk/pages_e.php?id=8",
};

// WhatsApp link with a ready-written message
export function whatsappHref(message) {
  if (!studio.whatsapp) return "/contact";
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}
