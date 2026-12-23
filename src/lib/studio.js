// Starting values for Admin > Business details, which replaces them once saved.
// Empty ones are left off the site, and it stays unlisted until `phone` is set.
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


// WhatsApp link with a ready-written message
export function whatsappHref(message, number) {
  if (!number) return "/contact";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
