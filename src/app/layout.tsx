import { Anek_Latin, Anek_Tamil, Fraunces } from "next/font/google";
import "./globals.css";
import BusinessProvider, { SiteProvider } from "../components/BusinessProvider";
import { getContent } from "../lib/content/store";
import SiteShell from "../components/SiteShell";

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

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${anek.variable} ${anekTamil.variable} antialiased`}
      >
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