"use client";

export default function LogoutButton() {
  async function handleLogout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    if (res.ok) window.location.href = "/login";
    else window.alert("Could not log out. Please try again.");
  }

  return (
    <button type="button" onClick={handleLogout} className="w-full rounded-lg border border-white/20 px-3 py-2 text-sm text-white hover:bg-white/10">
      Log out
    </button>
  );
}
