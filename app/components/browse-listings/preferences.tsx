import Button from "../button";
import Textbox from "../text";
<<<<<<< HEAD
import Icon from "./icon";

export default function Preferences() {
  return (
    <aside className="">
      <section
        className="rounded-xl border border-border-inputs bg-white p-5"
        aria-labelledby="preferences-title">
        <h2
          id="preferences-title"
          className="text-lg font-semibold tracking-tight">
          Your preferences
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-1">
          <div className="mb-5 flex items-center justify-between text-[11px] sm:col-span-2 lg:col-span-1">
            <p className="text-under-input">
              Refine your search
            </p>
            <Button
              variant="white"
              className="border-0! p-0! text-poly-green-dark!">
              Reset
            </Button>
          </div>
          <div className="mb-5 [&_label]:text-xs [&_label]:font-medium [&>div]:gap-2">
            <Textbox
              id="browse-rent"
              defaultValue="Up to $4,500"
              className="h-11 w-full text-xs font-normal">
              Monthly rent · entire home
            </Textbox>
            <div
              aria-hidden="true"
              className="mt-4 h-1 rounded-full bg-mini-labels">
              <div className="h-full w-[70%] rounded-full bg-poly-green-dark" />
            </div>
          </div>
          <fieldset className="mb-5 min-w-0">
            <legend className="mb-2 text-xs font-medium">
              Bedrooms
            </legend>
            <div className="flex h-11 items-center justify-between rounded-md border border-border-inputs px-3 text-xs">
              {["Any", "1", "2", "3", "4+"].map((beds) => (
                <Button
                  key={beds}
                  variant="white"
                  className="border-0! bg-transparent! px-1 py-0 text-xs">
                  {beds}
                </Button>
              ))}
            </div>
          </fieldset>
          <div className="mb-5 min-w-0 [&_label]:text-xs [&_label]:font-medium [&>div]:gap-2">
            <Textbox
              id="browse-move-in"
              defaultValue="Aug 15 – Sep 15, 2027"
              className="h-11 w-full min-w-0 text-xs font-normal">
              Move-in date
            </Textbox>
          </div>
          <div className="mb-5 min-w-0 [&_label]:text-xs [&_label]:font-medium [&>div]:gap-2">
            <Textbox
              id="browse-lease-length"
              defaultValue="Academic year or 12 months"
              className="h-11 w-full min-w-0 text-xs font-normal">
              Lease length
            </Textbox>
          </div>
=======
import Icon from "./icon-glyph";
import Link from "next/link";
import Form from "next/form";

type Current = {
   maxPrice: string;
   bedrooms: string ;
   moveIn: string;
   search : string
  };

export default function Preferences({current} : {current: Current}) {
  return (
    <aside className="">
      <section
        className="surface p-6"
        aria-labelledby="preferences-title">
        <h2
          id="preferences-title"
          className="text-xl font-medium tracking-tight">
          Your preferences
        </h2>
        <Form
          key={`${current.maxPrice}|${current.bedrooms}|${current.moveIn} | ${current.search}`}
          action="/listings"
          scroll={false}
          className="mt-5 grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-1">
          <input type="hidden" name="search" value={current.search} />
          <div className="mb-5 flex items-center justify-between text-xs sm:col-span-2 lg:col-span-1">
            <p className="text-muted">
              Refine your search
            </p>
            <Link href="/listings" className="rounded-full px-2.5 py-1 font-medium text-brand hover:bg-sand">
              Reset
              </Link>
          </div>

          <div className="mb-5 [&>div]:gap-2">
            <Textbox
              id="browse-rent"
              name="max_price"
              type="number"
              min="0"
              placeholder="e.g. 3000"
              defaultValue={current.maxPrice}
              className="w-full">
              Max monthly rent
            </Textbox>
          </div>

          <fieldset className="mb-5 min-w-0">
            <legend className="mb-2 text-[13px] font-medium">
              Bedrooms
            </legend>
            <div className="grid grid-cols-4 gap-1 rounded-full bg-paper p-1 text-sm">
              {[
                { label: "1", value: "1" },
                { label: "2", value: "2" },
                { label: "3", value: "3" },
                 { label: "4+", value: "" },
              ].map((opt) => (
                <label key={opt.label} className="cursor-pointer">
                  <input
                    type="radio"
                    name="bedrooms"
                    value={opt.value}
                    defaultChecked={current.bedrooms === opt.value}
                    className="peer sr-only"
                  />
                  <span className="grid h-10 place-items-center rounded-full transition-colors peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:bg-white">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>


          <div className="mb-5 min-w-0 [&>div]:gap-2">
            <Textbox
              id="browse-move-in"
              name="move_in"
              type="date"
              defaultValue={current.moveIn}
              className="w-full min-w-0">
              Move-in date
            </Textbox>
          </div>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          {[
            {
              title: "Home type",
              options: [
<<<<<<< HEAD
                { label: "House", checked: true },
=======
                { label: "House", checked: false },
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                { label: "Apartment", checked: false },
                { label: "Studio", checked: false }
              ]
            },
            {
              title: "Nice to have",
              options: [
                { label: "In-unit laundry", checked: false },
                { label: "Parking included", checked: false },
                { label: "Pets allowed", checked: false }
              ]
            }
          ].map((group) => (
            <fieldset
              key={group.title}
<<<<<<< HEAD
              className="mb-5 border-t border-border-inputs pt-5">
              <legend className="sr-only">{group.title}</legend>
              <p
                aria-hidden="true"
                className="mb-4 text-xs font-medium">
                {group.title}
              </p>
=======
              className="mb-5 border-t border-line pt-5">
              <legend className="sr-only">{group.title}</legend>

              <p
                aria-hidden="true"
                className="mb-4 text-[13px] font-medium">
                {group.title}
              </p>

>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
              <div className="flex flex-col gap-4">
                {group.options.map((option) => (
                  <label
                    key={option.label}
<<<<<<< HEAD
                    className="flex items-center gap-2 text-xs">
=======
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/80">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                    <input
                      type="checkbox"
                      defaultChecked={option.checked}

<<<<<<< HEAD
                      className="size-4 rounded border-border-inputs accent-poly-green-dark"
=======
                      className="size-4 rounded accent-ink"
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

<<<<<<< HEAD
          <Button className="h-10 w-full text-xs font-semibold sm:col-span-2 lg:col-span-1">
            Apply filters
          </Button>
        </div>
      </section>
      <div className="mt-3.5 hidden rounded-xl bg-mini-labels p-4 lg:block">
        <Icon
          name="cap"
          className="mb-3 size-5 text-poly-green-dark"
        />
        <h3 className="mb-2 text-xs font-medium">
          Students are welcome here.
        </h3>
        <p className="text-[11px] leading-relaxed text-under-input">
=======
          <Button type="submit" variant="primary" className="w-full sm:col-span-2 lg:col-span-1">
            Apply Filters
          </Button>

        </Form>
      </section>
      <div className="mt-4 hidden rounded-[1.75rem] bg-forest p-6 text-white lg:block">
        <Icon
          name="cap"
          className="mb-4 size-6 text-accent"
        />
        <h3 className="mb-2 text-base font-medium">
          Students are welcome here.
        </h3>
        <p className="text-sm leading-relaxed text-white/65">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
          Every housing listing accepts student applicants.
          Review each home’s lease requirements before applying.
        </p>
      </div>
    </aside>
  );
}
