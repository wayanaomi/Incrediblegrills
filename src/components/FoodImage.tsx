"use client";

import { useEffect, useState } from "react";

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders the real food photo when present. Falls back to a neutral,
 * clearly-labelled placeholder (never a stock photo) if the file is missing.
 *
 * The image is only mounted on the client: an <img> rendered during SSR can
 * fail to load before React attaches its error handler, so the fallback
 * would never trigger for genuinely missing files.
 */
export function FoodImage({ src, alt, className = "" }: FoodImageProps) {
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-brand-50 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {failed && (
          <span className="px-2 text-xs font-medium text-brand-700/70">
            Photo coming soon
          </span>
        )}
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
