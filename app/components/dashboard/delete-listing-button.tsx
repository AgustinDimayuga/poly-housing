"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { deleteMyListing } from "../../dashboard/actions";

export default function DeleteListingButton({
  listingId,
  listingType
}: {
  listingId: number;
  listingType: string;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const noun = listingType === "SUBLEASE" ? "sublease" : "listing";

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleDelete() {
    setError("");
    startTransition(async () => {
      const result = await deleteMyListing(listingId);
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="rounded-full bg-white px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-line ring-inset transition-colors hover:bg-red-50">
        Delete
      </button>
      {open && (
        <div className="absolute top-[calc(100%+0.5rem)] right-0 z-20 w-72 rounded-2xl bg-white p-4 text-left shadow-lg ring-1 ring-line">
          <p className="text-sm font-medium text-ink">
            Delete this {noun}?
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            This can’t be undone. Ideally this is only done once
            it’s actually been rented or filled — if it’s just
            temporarily unavailable, consider leaving it up
            instead of deleting it.
          </p>
          {error && (
            <p role="alert" className="mt-2 text-xs text-red-700">
              {error}
            </p>
          )}
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              disabled={isPending}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-muted hover:bg-sand">
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50">
              {isPending ? "Deleting…" : `Delete ${noun}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
