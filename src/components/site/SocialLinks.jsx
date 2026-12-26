"use client";

import { useBusiness } from "@/components/BusinessProvider";

export default function SocialLinks({ className = "" }) {
  const studio = useBusiness();

  return (
    <ul className={`flex flex-wrap gap-x-5 text-sm font-medium ${className}`}>
      {studio.socials.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
