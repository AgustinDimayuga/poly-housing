"use client";

import { useActionState } from "react";
import { setListingSaved } from "../../saved/actions";
import Icon from "../browse-listings/icon-glyph";
import Spinner from "../spinner";

export default function BookmarkButton({
  listingId,
  address,
  saved,
  className = "relative"
}: {
  listingId: number;
  address: string;
  saved: boolean;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(
    setListingSaved.bind(null, listingId, !saved),
    {}
  );

  return (
    <form className={className} action={formAction}>
      <button
        type="submit"
        disabled={pending}
        aria-pressed={saved}
        aria-label={`Save ${address}`}
        title={
          saved ? "Remove from saved listings" : "Save listing"
        }
        className="glass grid size-9 cursor-pointer place-items-center rounded-full text-ink disabled:opacity-60">
        {pending ? (
          <Spinner className="size-4" />
        ) : (
          <Icon
            name="bookmark"
            className={
              saved ? "size-4 fill-current text-brand" : "size-4"
            }
          />
        )}
      </button>
      {!pending && state.error && (
        <p
          role="alert"
          className="absolute top-11 right-0 w-48 rounded-lg bg-white p-2 text-xs text-ink shadow">
          {state.error}
        </p>
      )}
    </form>
  );
}
