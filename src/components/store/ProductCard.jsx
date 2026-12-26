import Link from "next/link";
import Photo from "@/components/Photo";
import { rupees } from "@/lib/content/format";

// The one card for everything in the store, so frames and mugs line up.
// The name is in the heading, so the picture needs no description of its own.
export default function ProductCard({ href, image, fit = "cover", name, price, was, inStock, tryOn }) {
  const off = was > price ? Math.round(((was - price) / was) * 100) : 0;

  return (
    <Link href={href} className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
        <Photo
          src={image}
          alt=""
          sizes="(min-width: 1024px) 33vw, 50vw"
          className={`${fit === "contain" ? "object-contain p-3" : "object-cover"} transition-transform duration-500 group-hover:scale-105`}
        />
      </div>
      <h2 className="mt-3 line-clamp-2 font-display text-base font-semibold text-brand md:text-xl">{name}</h2>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-base font-bold text-gray-900">{rupees(price)}</span>
        {off > 0 && (
          <>
            <span className="text-sm text-gray-500 line-through">{rupees(was)}</span>
            <span className="badge">{off}% off</span>
          </>
        )}
      </p>
      {inStock === false && <p className="mt-1 text-sm text-red-600">Out of stock</p>}
      {tryOn && <p className="link mt-1 text-sm">Try it with your photo</p>}
    </Link>
  );
}
