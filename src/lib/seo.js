export const siteUrl = () => process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const absolute = (path) => new URL(path, siteUrl()).href;

// trail: [name, path] pairs below the home page
export const breadcrumbs = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
});

const provider = (business) => ({ "@type": "LocalBusiness", "@id": absolute("/#business"), name: business.name });

export const service = (business, { name, description, path, image }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: absolute(path),
  ...(image && { image: absolute(image) }),
  areaServed: business.town,
  provider: provider(business),
});

export const product = (business, { name, description, path, images, price, inStock, sku }) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name,
  description,
  ...(sku && { sku }),
  ...(images.length && { image: images.map(absolute) }),
  ...(price != null && {
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "LKR",
      availability: `https://schema.org/${inStock ? "InStock" : "OutOfStock"}`,
      url: absolute(path),
      seller: provider(business),
    },
  }),
});

// Link previews for a detail page. Next replaces the whole openGraph block, so repeat its basics.
export const preview = (business, image) => ({ siteName: business.name, type: "website", ...(image && { images: [image] }) });
