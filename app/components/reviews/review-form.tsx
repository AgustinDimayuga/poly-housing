"use client";

import {
  startTransition,
  useActionState,
  useState,
  type ReactNode
} from "react";
import Link from "next/link";
import { listingHref } from "../../listings/format";
import Button from "../button";
import Textbox from "../text";
import Textarea from "../textarea";
import Icon from "../browse-listings/icon-glyph";
import { postReview } from "./action";

const inputClass =
  "min-h-[42px] w-full px-2.5 text-[13px] outline-none focus:border-poly-green-dark focus:ring-2 focus:ring-poly-green-dark/15";
function Section({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[10px] border border-border-inputs bg-white p-5">
      <h2 className="mb-5 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function StarRating({
  label,
  name,
  required = false
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  const [rating, setRating] = useState(0);
  return (
    <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 first:mb-2 first:border-b first:border-border-inputs first:pb-4">
      <legend className="text-[13px]">
        {label}
        {required ? " *" : ""}
      </legend>
      <div className="flex text-poly-green-dark">
        {[1, 2, 3, 4, 5].map((value) => (
          <label
            key={value}
            className="grid size-8 cursor-pointer place-items-center">
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              value={value}
              checked={rating === value}
              required={required}
              onChange={() => setRating(value)}
              aria-label={`${label}: ${value} ${value === 1 ? "star" : "stars"}`}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-[21px] rounded-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
              fill={value <= rating ? "currentColor" : "none"}
              stroke={
                value <= rating ? "currentColor" : "#7b867e"
              }
              strokeWidth="1.5">
              <path d="m12 3 2.6 6.4 6.9.5-5.3 4.5 1.7 6.6-5.9-3.7L6.1 21l1.7-6.6-5.3-4.5 6.9-.5Z" />
            </svg>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ReviewForm({
  listingId
}: {
  listingId: number;
}) {
  const [state, formAction, isPending] = useActionState(
    postReview.bind(null, listingId),
    {}
  );
  const [review, setReview] = useState("");
  const [moveIn, setMoveIn] = useState("");
  const [moveOut, setMoveOut] = useState("");
  const [curResident, setCurResident] = useState(false);

  return (
    <form
      className="flex min-w-0 flex-col gap-5 text-[13px] [&_label]:text-xs [&_label]:font-medium [&_input]:font-normal [&_textarea]:font-normal [&_input[type=checkbox]]:size-4 [&_input[type=checkbox]]:shrink-0 [&_input[type=checkbox]]:accent-poly-green-dark"
      onSubmit={(event) => {
        event.preventDefault();
        if (isPending) return;
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}>
      <Section title="When did you live here?">
        <div className="grid gap-4 sm:grid-cols-2">
          <Textbox
            id="move-in"
            name="moveIn"
            type="month"
            value={moveIn}
            onChange={(event) =>
              setMoveIn(event.currentTarget.value)
            }
            required
            className={inputClass}>
            Move-in month &amp; year *
          </Textbox>
          {!curResident && (
            <Textbox
              id="move-out"
              name="moveOut"
              type="month"
              value={moveOut}
              onChange={(event) =>
                setMoveOut(event.currentTarget.value)
              }
              min={moveIn || undefined}
              required
              className={inputClass}>
              Move-out month &amp; year *
            </Textbox>
          )}
        </div>
        <label className="my-4 flex items-center gap-2">
          <input
            type="checkbox"
            name="currentResident"
            checked={curResident}
            onChange={(event) =>
              setCurResident(event.currentTarget.checked)
            }
          />
          I currently live here
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label
            className="flex flex-col gap-3"
            htmlFor="arrangement">
            Your living arrangement
            <select
              id="arrangement"
              name="arrangement"
              defaultValue="shared"
              className={`${inputClass} appearance-none rounded-md border border-border-inputs bg-white font-normal`}>
              <option value="shared">
                Shared home with roommates
              </option>
              <option value="alone">Lived on my own</option>
              <option value="family">
                Shared home with family
              </option>
            </select>
          </label>
          <Textbox
            id="monthly-rent"
            name="monthlyRent"
            maxLength={100}
            className={inputClass}>
            Monthly rent you paid
          </Textbox>
        </div>
      </Section>

      <Section title="Rate your experience">
        <div className="-mb-2 -mt-2">
          <StarRating
            label="Overall experience"
            name="overallRating"
            required
          />
          <StarRating
            label="Property condition"
            name="condRating"
          />
          <StarRating
            label="Landlord communication"
            name="landlordRating"
          />
          <StarRating
            label="Maintenance response"
            name="maintRating"
          />
        </div>
      </Section>

      <Section title="Write Review">
        <div className="flex flex-col gap-5">
          <Textbox
            id="review-title"
            name="title"
            required
            maxLength={150}
            className={inputClass}>
            Review title *
          </Textbox>
          <Textarea
            id="review"
            name="review"
            required
            maxLength={2000}
            onChange={(e) => setReview(e.target.value)}
            aria-describedby="review-help"
            className={`${inputClass} min-h-[96px] resize-y leading-[19px]`}>
            Your review *
          </Textarea>
          <p
            id="review-help"
            className="-mt-1 text-[11px] leading-4 text-under-input">
            {review.length.toLocaleString()} / 2,000 characters
            · Be specific about your experience living here.
          </p>
          <Textarea
            id="budget"
            name="budget"
            maxLength={2000}
            className={`${inputClass} min-h-[96px] resize-y leading-[19px]`}>
            Anything students should budget for?
          </Textarea>
          <Textbox
            id="advice"
            name="advice"
            maxLength={500}
            className={inputClass}>
            Advice for the next residents (optional)
          </Textbox>
        </div>
      </Section>

      <Section title="How your review will appear">
        <div className="grid gap-4 sm:grid-cols-2">
          <Textbox
            id="display-name"
            name="displayName"
            maxLength={80}
            placeholder="Resident"
            className={inputClass}>
            Display name
          </Textbox>
        </div>
        <p className="my-4 text-[11px] leading-[18px] text-under-input">
          Your email and exact move-in / move-out dates won’t be
          shown. Your review will show the years you lived here.
        </p>
        <div className="flex flex-col gap-4">
          <label className="flex items-start gap-2 leading-[18px]">
            <input
              type="checkbox"
              name="livedHere"
              required
              className="mt-px"
            />
            I personally lived at this property and this
            reflects my own experience. *
          </label>
          <label className="flex items-start gap-2 leading-[18px]">
            <input
              type="checkbox"
              name="guidelinesAccepted"
              required
              className="mt-px"
            />
            My review follows the Community Guidelines. *
          </label>
        </div>
        {state.error && (
          <p role="alert" className="mt-4 text-red-700">
            {state.error}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-inputs pt-4">
          <p className="text-[11px] text-under-input">
            * Required fields
          </p>
          <div className="flex items-center gap-2.5">
            <Link
              href={`${listingHref(listingId)}#listing-reviews-title`}
              className="rounded-md border border-border-inputs px-4 py-2.5 hover:bg-poly-green-light">
              Cancel
            </Link>
            <Button
              type="submit"
              disabled={isPending}
              className="flex min-h-10 items-center gap-2 px-4 py-2.5 font-medium hover:bg-green-button-click focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poly-green-dark">
              <Icon name="arrow" />
              {isPending ? "Submitting…" : "Submit review"}
            </Button>
          </div>
        </div>
      </Section>
    </form>
  );
}
