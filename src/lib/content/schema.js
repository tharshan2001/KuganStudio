// What admin can edit. The forms and the server checks are both built from this file.

// The same fields for each service
const service = (key, group) => [
  { key: `${key}Name`, label: "Name", type: "text", required: true, group },
  { key: `${key}Card`, label: "Short line on the home page", type: "text" },
  { key: `${key}Text`, label: "Introduction", type: "textarea" },
  { key: `${key}Points`, label: "Tick list", type: "textarea", hint: "one per line" },
  { key: `${key}Photo`, label: "Photo", type: "image" },
];

const text = (key, label, extra) => ({ key, label, type: "text", ...extra });
const long = (key, label, extra) => ({ key, label, type: "textarea", ...extra });
const heading = (key, label, extra) => text(key, label, { required: true, ...extra });
const auto = "leave empty for the automatic line";

const menu = (key, label, group) => ({
  key, label, group, type: "list", itemName: "link", min: 1, max: 14, collapse: true, titleKey: "label",
  fields: [
    heading("label", "Words"),
    { key: "href", label: "Goes to", type: "link", required: true, hint: "a page of this site like /gallery, or a full https:// address" },
    { key: "hidden", label: "Hide this link", type: "checkbox" },
  ],
});

const searchPage = ([key, group]) => [
  heading(`${key}Title`, "Title", { group, hint: "shown in the browser tab and in search results" }),
  long(`${key}Description`, "Description", { hint: auto }),
];

const legalPage = (key, group) => [
  heading(`${key}Title`, "Page heading", { group }),
  text(`${key}Lead`, "Line under the heading"),
  {
    key, label: "Sections", type: "list", itemName: "section", max: 30, pageSize: 10, collapse: true, titleKey: "heading",
    fields: [heading("heading", "Heading"), long("text", "Text")],
  },
];

const priceList = (key, label, group) => ({
  key, label, group, type: "list", itemName: "price", min: 1, max: 30, pageSize: 10,
  fields: [
    { key: "item", label: "Item or size", type: "text", required: true },
    { key: "price", label: "Price in rupees", type: "number", required: true, hint: "digits only, like 1650" },
  ],
});
export const sections = {
  business: {
    title: "Business details",
    description: "Used in the header, footer, contact page and every WhatsApp button.",
    view: "/contact",
    fields: [
      { key: "name", label: "Studio name", type: "text", required: true },
      { key: "town", label: "Town", type: "text", required: true },
      { key: "since", label: "Year the studio opened", type: "year" },
      { key: "phone", label: "Phone", type: "tel", hint: "as customers dial it. The site stays out of search results until this is filled in" },
      { key: "whatsapp", label: "WhatsApp number", type: "whatsapp", hint: "with country code, like 94771234567" },
      { key: "email", label: "Email", type: "email" },
      { key: "address", label: "Address", type: "text" },
      { key: "hours", label: "Opening hours", type: "textarea" },
      { key: "mapQuery", label: "Map search", type: "text", hint: "what Google Maps should look for" },
      {
        key: "socials", label: "Social links", type: "list", itemName: "link",
        fields: [
          { key: "label", label: "Name", type: "text", required: true },
          { key: "href", label: "Address (https://…)", type: "url", required: true },
        ],
      },
    ],
  },
  home: {
    title: "Home page",
    description: "The slideshow, both collages, the videos and the section headings.",
    view: "/",
    fields: [
      {
        key: "slides", label: "Slideshow", type: "list", itemName: "slide", min: 1, max: 8,
        fields: [
          { key: "image", label: "Photo", type: "image" },
          { key: "text", label: "Headline", type: "textarea", required: true, hint: "press Enter to start a new line" },
          { key: "subText", label: "Smaller line", type: "text" },
        ],
      },
      { key: "momentsTitle", label: "Heading", type: "text", required: true, group: "First collage" },
      { key: "momentsLabels", label: "Line under the heading", type: "text" },
      { key: "moment1", label: "Top left (wide)", type: "image" },
      { key: "moment2", label: "Top right (narrow)", type: "image" },
      { key: "moment3", label: "Bottom left", type: "image" },
      { key: "moment4", label: "Bottom right", type: "image" },
      { key: "filmsTitle", label: "Heading", type: "text", required: true, group: "Films and stills" },
      { key: "film1", label: "Top left photo (large)", type: "image" },
      { key: "film2", label: "Top right video", type: "video" },
      { key: "film3", label: "Bottom video (wide)", type: "video" },
      { key: "film4", label: "Right photo (tall)", type: "image" },
      { key: "servicesTitle", label: "Services heading", type: "text", required: true, group: "Other headings" },
      { key: "shootsTitle", label: "Photo shoots heading", type: "text", required: true },
      { key: "albumsTitle", label: "Albums heading", type: "text", required: true },
      { key: "visitTitle", label: "Visit heading", type: "text", required: true },
    ],
  },
  shoots: {
    title: "Photo shoots",
    description: "The shoot cards on the home and Photo shoots pages. The booking form offers these names.",
    view: "/shoots",
    fields: [
      { key: "title", label: "Page heading", type: "text", required: true },
      { key: "lead", label: "Line under the heading", type: "text" },
      {
        key: "items", label: "Shoots", type: "list", itemName: "shoot", min: 1, max: 12, collapse: true, titleKey: "name",
        fields: [
          { key: "name", label: "Name", type: "text", required: true },
          { key: "text", label: "Description", type: "textarea" },
          { key: "details", label: "More about it", type: "textarea", hint: "shown on this shoot's own page, one paragraph per line" },
          { key: "image", label: "Photo", type: "image", decorative: true },
        ],
      },
    ],
  },
  gallery: {
    title: "Gallery",
    description: "Visitors can filter the photos by category.",
    view: "/gallery",
    fields: [
      { key: "title", label: "Page heading", type: "text", required: true },
      { key: "lead", label: "Line under the heading", type: "text" },
      {
        key: "items", label: "Photos", type: "list", itemName: "photo", max: 100, pageSize: 12, collapse: true, titleKey: "category",
        fields: [
          { key: "image", label: "Photo", type: "image" },
          { key: "category", label: "Category", type: "text", required: true, hint: "photos with the same word are grouped" },
        ],
      },
    ],
  },
  packages: {
    title: "Packages",
    description: "Prices and what each package includes.",
    view: "/packages",
    fields: [
      { key: "title", label: "Page heading", type: "text", required: true },
      { key: "lead", label: "Line under the heading", type: "text" },
      {
        key: "items", label: "Packages", type: "list", itemName: "package", min: 1, max: 6, collapse: true, titleKey: "name",
        fields: [
          { key: "name", label: "Name", type: "text", required: true },
          { key: "price", label: "Price", type: "text", required: true, hint: "like Rs. 45,000" },
          { key: "includes", label: "What is included", type: "textarea", hint: "one per line" },
        ],
      },
    ],
  },
  services: {
    title: "Services",
    description: "The Services, Printing and Passport photos pages. Amounts are under Prices.",
    view: "/services",
    fields: [
      { key: "title", label: "Page heading", type: "text", required: true },
      { key: "lead", label: "Line under the heading", type: "text" },
      ...service("passport", "Passport photos"),
      ...service("prints", "Photo printing"),
      ...service("cups", "Cup printing"),
      ...service("frames", "Photo frames"),
      ...service("albums", "Album design"),
      { key: "stepsTitle", label: "Heading", type: "text", required: true, group: "How ordering works" },
      {
        key: "steps", label: "Steps", type: "list", itemName: "step", max: 6,
        fields: [
          { key: "title", label: "Title", type: "text", required: true },
          { key: "body", label: "Text", type: "textarea" },
        ],
      },
      { key: "printingTitle", label: "Page heading", type: "text", required: true, group: "Printing page" },
      { key: "printingLead", label: "Line under the heading", type: "text", hint: "leave empty for the automatic line" },
      { key: "passportTitle", label: "Page heading", type: "text", required: true, group: "Passport photos page" },
      { key: "passportLead", label: "Line under the heading", type: "textarea" },
      heading("passportStepsTitle", "Steps heading"),
      heading("passportPriceTitle", "Price heading"),
      { key: "passportSteps", label: "How it works", type: "textarea", hint: "one step per line" },
      { key: "passportNote", label: "Note under the price", type: "textarea" },
      { key: "passportUrl", label: "Immigration department link (https://…)", type: "url", required: true },
    ],
  },
  prices: {
    title: "Prices",
    description: "Change a price here and it changes everywhere it is shown. Package prices are under Packages.",
    view: "/services",
    fields: [
      { key: "passport", label: "Passport photo with acknowledgement note", type: "number", required: true, hint: "in rupees" },
      priceList("photos", "Photo prints", "Printing"),
      priceList("cups", "Cups", "Cups"),
      priceList("frames", "Frame sizes", "Frames"),
      { ...priceList("albums", "Album prices", "Albums"), min: 0 },
      { key: "frameLeadTime", label: "Time to make a frame", type: "text", required: true, hint: "like 3 to 5 working days" },
      { key: "frameDelivery", label: "Collection and delivery", type: "text" },
    ],
  },
  about: {
    title: "About and team",
    description: "The About page.",
    view: "/about",
    fields: [
      heading("title", "Page heading"),
      long("lead", "Line under the heading", { hint: auto }),
      { key: "photo", label: "Photo", type: "image" },
      heading("heading", "Introduction heading"),
      text("eyebrow", "Small line under it"),
      long("intro", "Introduction"),
      {
        key: "features", label: "Strengths", type: "list", itemName: "strength", max: 6,
        fields: [heading("title", "Title"), long("description", "Text")],
      },
      heading("teamTitle", "Heading", { group: "Team" }),
      text("teamLead", "Line under the heading", { hint: auto }),
      {
        key: "team", label: "People", type: "list", itemName: "person", max: 20, pageSize: 10, collapse: true, titleKey: "role",
        fields: [heading("role", "Name or role"), long("text", "What they do")],
      },
    ],
  },
  reviews: {
    title: "Reviews",
    description: "Shown on the home page. Use customers' own words, with their permission.",
    view: "/",
    fields: [
      heading("title", "Heading"),
      {
        key: "items", label: "Reviews", type: "list", itemName: "review", max: 30, pageSize: 10, collapse: true, titleKey: "name",
        fields: [
          heading("name", "Customer"),
          text("event", "Occasion"),
          long("text", "What they said", { required: true }),
          { key: "genuine", label: "The customer said this and agreed to have it shown", type: "checkbox" },
        ],
      },
    ],
  },
  faq: {
    title: "FAQ",
    description: "Questions and answers, in groups.",
    view: "/faq",
    fields: [
      heading("title", "Page heading"),
      text("lead", "Line under the heading"),
      {
        key: "groups", label: "Groups", type: "list", itemName: "group", max: 12, pageSize: 5, collapse: true, titleKey: "group",
        fields: [
          heading("group", "Group name"),
          {
            key: "items", label: "Questions", type: "list", itemName: "question", max: 30, collapse: true, titleKey: "question",
            fields: [heading("question", "Question"), long("answer", "Answer", { required: true })],
          },
        ],
      },
    ],
  },
  legal: {
    title: "Privacy and terms",
    description: "Have someone check changes to these: they are promises to your customers.",
    view: "/privacy",
    fields: [...legalPage("privacy", "Privacy page"), ...legalPage("terms", "Terms page")],
  },
  pages: {
    title: "Other pages",
    description: "Contact, booking and store headings, and the booking banner.",
    view: "/contact",
    fields: [
      heading("bandTitle", "Heading", { group: "Booking banner" }),
      text("bandText", "Line under the heading"),
      heading("bandButton", "Button"),
      heading("contactTitle", "Page heading", { group: "Contact page" }),
      text("contactLead", "Line under the heading", { hint: auto }),
      heading("bookTitle", "Page heading", { group: "Booking page" }),
      text("bookLead", "Line under the heading", { hint: auto }),
      heading("albumsTitle", "Page heading", { group: "Albums page" }),
      long("albumsLead", "Line under the heading"),
      heading("storeTitle", "Page heading", { group: "Store" }),
      long("storeLead", "Line under the heading"),
      { key: "storePhoto", label: "Header photo", type: "image" },
      heading("sizesTitle", "Size price list heading (frame pages)"),
      heading("moreTitle", "Related frames heading (frame pages)"),
    ],
  },
  brand: {
    title: "Logo and intro",
    description: "The logo, the opening animation, the browser tab icon and the picture shown when a link is shared.",
    view: "/",
    fields: [
      { key: "logo", label: "Logo", type: "image", decorative: true, asIs: true, hint: "a white or light PNG with a see-through background: it sits on navy" },
      { key: "intro", label: "Play the opening animation (once a day for each visitor)", type: "checkbox", group: "Opening animation" },
      text("introLine", "Small line above the logo", { hint: "leave empty for none" }),
      { key: "icon", label: "Browser tab icon", type: "image", decorative: true, asIs: true, group: "Browser and sharing", hint: "a square PNG" },
      { key: "shareImage", label: "Picture shown when a link to the site is shared", type: "image", format: "jpeg" },
    ],
  },
  menus: {
    title: "Menus",
    description: "The links at the top and bottom of every page. The bottom shows both lists.",
    view: "/",
    fields: [
      menu("header", "Links at the top", "Top menu"),
      heading("bookLabel", "Booking button"),
      menu("footer", "Extra links at the bottom", "Bottom of the page"),
    ],
  },
  search: {
    title: "Search and sharing",
    description: "Page titles and descriptions, as search engines and shared links show them.",
    view: "/",
    fields: [
      heading("homeTitle", "Words after the studio's name", { group: "Home page" }),
      long("homeDescription", "Description", { hint: auto }),
      ...[["about", "About page"], ["albums", "Albums page"], ["book", "Booking page"], ["contact", "Contact page"], ["faq", "FAQ page"], ["gallery", "Gallery page"], ["packages", "Packages page"], ["passport", "Passport photos page"], ["printing", "Printing page"], ["privacy", "Privacy page"], ["services", "Services page"], ["shoots", "Photo shoots page"], ["store", "Store"], ["terms", "Terms page"]].flatMap(searchPage),
    ],
  },
};
