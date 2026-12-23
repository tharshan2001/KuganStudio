import { Anek_Latin, Anek_Tamil, Fraunces } from "next/font/google";
import "./globals.css";
import { studio } from "../lib/studio";
import SiteShell from "../components/SiteShell";

export const metadata = {
  // Not listed in search results until customers have a way to reach the studio
  robots: !studio.phone ? { index: false, follow: false } : undefined,
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: { siteName: "Kugan Studio", type: "website" },
  title: { default: "Kugan Studio | Photography and Frames", template: "%s | Kugan Studio" },
  description: "Kugan Studio, Chavakachcheri: wedding and event photography, passport photos, photo and cup printing, and frames.",
};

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${anek.variable} ${anekTamil.variable} antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: introCover }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}