import Textarea from "../textarea";
import Button from "../button";

export default function Listing_Summary() {
  return (
<<<<<<< HEAD
    <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-border-inputs w-full">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-signup-title-green">
          $3,600 / month
        </h1>
        <p className="text-xs text-under-input">
=======
    <div className="surface flex w-full flex-col gap-5 p-6">
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-medium tracking-tight">
          $3,600 <span className="text-base font-normal text-muted">/ month</span>
        </p>
        <p className="text-sm text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          Entire home · available Sep 1, 2027
        </p>
      </div>

<<<<<<< HEAD
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mini-labels text-sm font-medium text-poly-green-dark">
          EK
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-semibold">Emma Kim</p>
          <p className="text-xs text-under-input">
=======
      <div className="flex items-center gap-3 rounded-[1.25rem] bg-paper p-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-medium text-white">
          EK
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-medium">Emma Kim</p>
          <p className="text-xs text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
            Property owner · Cedar Rentals
          </p>
        </div>
      </div>

<<<<<<< HEAD
      <div className="flex flex-col gap-1 text-xs">
        <p>emma@cedarrentals.example</p>
        <p>(805) 555-0142</p>
        <p className="text-under-input mt-1">
=======
      <div className="flex flex-col gap-1 text-sm">
        <p>emma@cedarrentals.example</p>
        <p>(805) 555-0142</p>
        <p className="mt-1 text-xs text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          Prefers messages · usually replies in 1–2 days
        </p>
      </div>

      <Textarea
        id="inquiry-message"
        className="h-28"
        defaultValue="Hi Emma, my roommates and I are interested in Cedar House for September 2027. Is a tour available?">
        Your message
      </Textarea>

      <div className="flex flex-col gap-3">
<<<<<<< HEAD
        <Button className="h-10" variant="primary">
          Send inquiry
        </Button>
        <Button className="h-10" variant="white">
=======
        <Button className="w-full" variant="primary">
          Send inquiry
        </Button>
        <Button className="w-full" variant="white">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          Start application
        </Button>
      </div>

<<<<<<< HEAD
      <p className="text-[11px] text-under-input">
=======
      <p className="text-xs leading-relaxed text-muted">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        No payment is required to send an inquiry. Confirm lease
        terms with the owner before applying.
      </p>
    </div>
  );
}
