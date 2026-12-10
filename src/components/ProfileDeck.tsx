import Image from "next/image";
import { profileDeck } from "@/lib/content";

const pages = Array.from({ length: profileDeck.pages }, (_, i) => ({
  n: i + 1,
  src: `${profileDeck.pagePath}/page-${String(i + 1).padStart(2, "0")}.jpg`,
}));

/**
 * The company-profile deck laid out as one vertical document: every page in
 * order, top to bottom, scrolling with the rest of the site.
 *
 * The pages are 16:9 slides, so on a phone they shrink to a width where the
 * slide's own body text is too small to read. Each page is therefore a link to
 * its full-size image, which opens in its own tab where it can be pinch-zoomed
 * — and the PDF is one tap away at the top of the section. No client
 * JavaScript; pages beyond the first two load lazily.
 */
export default function ProfileDeck() {
  return (
    <div className="mx-auto max-w-4xl space-y-3 sm:space-y-5">
      {pages.map((page, i) => (
        <figure
          key={page.src}
          id={`page-${page.n}`}
          className="relative scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-md shadow-forest-900/10 ring-1 ring-forest-800/10 sm:rounded-card sm:shadow-lg"
        >
          <a
            href={page.src}
            target="_blank"
            rel="noopener"
            aria-label={`Open page ${page.n} of ${pages.length} full size`}
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset"
          >
            <Image
              src={page.src}
              alt={`Chagika company profile, page ${page.n} of ${pages.length}`}
              width={1600}
              height={900}
              priority={i < 2}
              loading={i < 2 ? undefined : "lazy"}
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="h-auto w-full"
            />
          </a>

          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-2.5 pb-2.5 sm:px-3 sm:pb-3">
            {/* Only worth saying where the slide text is genuinely too small */}
            <span className="rounded-full bg-forest-900/75 px-2.5 py-1 text-[0.65rem] font-semibold text-white backdrop-blur sm:hidden">
              Tap to enlarge
            </span>
            <span className="ml-auto rounded-full bg-forest-900/75 px-2.5 py-1 text-[0.65rem] font-semibold text-white backdrop-blur sm:px-3 sm:text-xs">
              {String(page.n).padStart(2, "0")} / {pages.length}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
