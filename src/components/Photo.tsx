"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Remote photo with a graceful gradient fallback, so a blocked or dead image URL
 * degrades into brand-coloured art rather than a broken frame.
 */
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  // next/image `fill` needs a positioned ancestor. Only add `relative` when the
  // caller has not supplied its own position class: Tailwind emits `.relative`
  // after `.absolute` at equal specificity, so hardcoding it here would beat an
  // `absolute` passed in via className and collapse the wrapper to zero height.
  const positioned = /(^|\s)(absolute|fixed|sticky|relative)(\s|$)/.test(
    className,
  );

  return (
    <div
      className={`${positioned ? "" : "relative"} overflow-hidden bg-linear-to-br from-mint-200 via-brand-400 to-forest-700 ${className}`}
    >
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      )}
    </div>
  );
}
