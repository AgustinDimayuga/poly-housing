"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * Drop-in replacement for next/image that shows a shimmering
 * skeleton in place of the image until it finishes loading.
 * Expects the parent element to be `relative` (same requirement
 * as `fill`).
 */
export default function ImageWithSkeleton({
  className = "",
  onLoad,
  ...props
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton absolute inset-0 rounded-[inherit]"
        />
      )}
      <Image
        {...props}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </>
  );
}
