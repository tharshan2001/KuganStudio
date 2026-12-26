import { Anek_Latin, Anek_Tamil, Fraunces } from "next/font/google";
import "./globals.css";
import BusinessProvider, { SiteProvider } from "../components/BusinessProvider";
import { getContent } from "../lib/content/store";
import SiteShell from "../components/SiteShell";
import JsonLd from "../components/seo/JsonLd";
import { absolute } from "../lib/seo";

// Picks up saved content even if a page was built while the database was away
export const revalidate = 300;

export async function generateMetadata() {
  const business = await getContent("business");
  const search = await getContent("search");
  const { icon, shareImage } = await getContent("brand");
  return {
    icons: { icon: icon.src },
    // Not listed in search results until customers have a way to reach the studio
    robots: !business.phone ? { index: false, follow: false } : undefined,
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
    // "./" is resolved against each page's own address, so every page names itself as the original
    alternates: { canonical: "./" },
    openGraph: { siteName: business.name, type: "website", images: [{ url: shareImage.src, alt: shareImage.alt }] },
    title: { default: `${business.name} | ${search.homeTitle}`, template: `%s | ${business.name}` },
    description: search.homeDescription || `${business.name}, ${business.town}: wedding and event photography, passport photos, photo and cup printing, and frames.`,
  };
}

// Runs before first paint: cover the page if the intro is about to play
const introCover = `try {
  var p = location.pathname, last = localStorage.getItem("seenIntro");
  if (p !== "/login" && p !== "/admin" && p.indexOf("/admin/") !== 0 &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      (!last || Date.now() - Number(last) > 86400000)) {
    document.documentElement.classList.add("intro-pending");
  }
} catch (e) {}`;

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz"] });
const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"] });
// Only downloaded on pages that contain Tamil text
const anekTamil = Anek_Tamil({ variable: "--font-anek-tamil", subsets: ["tamil"], preload: false });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const business = await getContent("business");
  const site = { brand: await getContent("brand"), menus: await getContent("menus") };

  // Who the business is, for search engines and maps
  const local = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absolute("/#business"),
    name: business.name,
    url: absolute("/"),
    image: absolute(site.brand.shareImage.src),
    ...(business.phone && { telephone: business.phone }),
    ...(business.email && { email: business.email }),
    ...(business.address && { address: { "@type": "PostalAddress", streetAddress: business.address, addressLocality: business.town, addressCountry: "LK" } }),
    ...(business.since && { foundingDate: String(business.since) }),
    ...(business.socials?.length && { sameAs: business.socials.map((social: { href: string }) => social.href) }),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${anek.variable} ${anekTamil.variable} antialiased`}
      >
        <JsonLd data={local} />
        {site.brand.intro && <script dangerouslySetInnerHTML={{ __html: introCover }} />}
        <BusinessProvider value={business}>
          <SiteProvider value={site}>
            <SiteShell>{children}</SiteShell>
          </SiteProvider>
        </BusinessProvider>
      </body>
    </html>
  );
}