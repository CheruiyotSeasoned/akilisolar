import Photo from "./Photo";
import { gallery } from "@/lib/content";

/**
 * Masonry-ish photo wall. Every third tile spans two rows so the grid reads as
 * a gallery rather than a uniform sheet of thumbnails.
 */
export default function Gallery({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery;

  return (
    <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] lg:grid-cols-4">
      {items.map((item, i) => (
        <figure
          key={item.src}
          className={`reveal group relative overflow-hidden rounded-card ${
            i % 6 === 0 || i % 6 === 4 ? "row-span-2" : ""
          }`}
        >
          <Photo
            src={item.src}
            alt={item.caption}
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-900/85 to-transparent px-4 pb-3.5 pt-10 text-xs font-semibold text-white">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
