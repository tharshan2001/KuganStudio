// src/lib/auth.js
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const JWT_SECRET = process.env.JWT_SECRET;

export async function verifyToken() {
  // Read first and outside the try block, so Next.js always sees that the page
  // depends on cookies, also in a build that has no secrets
  const token = (await cookies()).get("token")?.value;

  if (!JWT_SECRET) {
    console.error("JWT_SECRET is not set");
    return null;
  }
  if (!token) return null;

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return null;
  }
}

export function isAdmin(user) {
  return user?.role === "admin";
}

// For admin pages and layouts: sends everyone else to the login page.
export async function requireAdminPage() {
  const user = await verifyToken();
  if (!isAdmin(user)) redirect("/login");
  return user;
}
