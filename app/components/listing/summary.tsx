import Textarea from "../textarea";
import Button from "../button";

export default function Listing_Summary() {
  return (
    <div className="surface flex w-full flex-col gap-5 p-6">
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-medium tracking-tight">
          $3,600 <span className="text-base font-normal text-muted">/ month</span>
        </p>
        <p className="text-sm text-muted">
          Entire home · available Sep 1, 2027
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-[1.25rem] bg-paper p-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-medium text-white">
          EK
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-medium">Emma Kim</p>
          <p className="text-xs text-muted">
            Property owner · Cedar Rentals
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1 text-sm">
        <p>emma@cedarrentals.example</p>
        <p>(805) 555-0142</p>
        <p className="mt-1 text-xs text-muted">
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
        <Button className="w-full" variant="primary">
          Send inquiry
        </Button>
        <Button className="w-full" variant="white">
          Start application
        </Button>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        No payment is required to send an inquiry. Confirm lease
        terms with the owner before applying.
      </p>
    </div>
  );
}
