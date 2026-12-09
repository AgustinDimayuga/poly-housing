"use client";

import { useRef, useState } from "react";
import ImageWithSkeleton from "../image-with-skeleton";

export default function ListingPhotoGallery({
  listingId,
  address,
  photoCount
}: {
  listingId: number;
  address: string;
  photoCount: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<
    number | null
  >(null);
  const photoSource = (index: number) =>
    `/api/listing-photos/${listingId}/${index}`;
  const photoLabel = (index: number) =>
    `Photo ${index + 1} of ${address}`;

  return (
    <>
      <section
        className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3"
        aria-label="Listing photos">
        {Array.from({ length: photoCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Open photo ${index + 1} of ${address} at full size`}
            aria-haspopup="dialog"
            onClick={() => {
              setSelectedPhoto(index);
              dialogRef.current?.showModal();
            }}
            className={`group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-[1.25rem] bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:rounded-[1.75rem] ${
              index === 0
                ? photoCount === 1
                  ? "col-span-full max-h-[540px]"
                  : "col-span-2 md:row-span-2 md:aspect-auto"
                : ""
            }`}>
            <ImageWithSkeleton
              src={photoSource(index)}
              alt=""
              fill
              unoptimized
              sizes={
                index === 0
                  ? "(min-width: 768px) 50vw, 100vw"
                  : "(min-width: 768px) 25vw, 50vw"
              }
              className="object-cover motion-safe:scale-105 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-100"
            />
          </button>
        ))}
      </section>

      <dialog
        ref={dialogRef}
        aria-label="Full listing photo"
        onClose={() => setSelectedPhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget)
            dialogRef.current?.close();
        }}
        className="fixed inset-0 m-auto h-[92dvh] max-h-none w-[96vw] max-w-none overflow-hidden bg-transparent backdrop:bg-black/85">
        {selectedPhoto !== null && (
          <ImageWithSkeleton
            key={selectedPhoto}
            src={photoSource(selectedPhoto)}
            alt={photoLabel(selectedPhoto)}
            fill
            unoptimized
            sizes="96vw"
            className="object-contain"
          />
        )}
        <button
          type="button"
          aria-label="Close photo"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full bg-black/75 text-2xl text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
    </>
  );
}
