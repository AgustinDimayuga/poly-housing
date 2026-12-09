import Image from "next/image";
import type { ReactNode } from "react";

// Photo panel shown beside the login and signup forms on large screens.
export default function AuthPanel({
  src,
  alt,
  children
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <div className="relative hidden h-[640px] overflow-hidden rounded-[2.5rem] bg-ink text-white lg:sticky lg:top-6 lg:block">
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="50vw"
        className="animate-ken-burns object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-10">{children}</div>
    </div>
  );
}
