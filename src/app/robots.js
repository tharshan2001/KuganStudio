export default function robots() {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return {
    // Photos are served from /api/images, so search engines may read those
    rules: { userAgent: "*", allow: ["/", "/api/images/"], disallow: ["/admin", "/login", "/api/"] },
    sitemap: new URL("/sitemap.xml", base).href,
  };
}
