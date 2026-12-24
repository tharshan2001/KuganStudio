// Starting values for Admin > Business details, which replaces them once saved.
// Empty ones are left off the site; without `phone` it stays out of search results.
export const studio = {
  name: "Kugan Studio",
  town: "Chavakachcheri",
  since: "1950", // year the studio opened
  phone: "077 303 9450", // as customers dial it
  whatsapp: "94779960169", // digits only, with country code and no "+"
  email: "kuganstudio1950@gmail.com",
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
