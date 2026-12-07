import Button from "../button";
import Textbox from "../text";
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
          {[
            {
              title: "Home type",
              options: [
                { label: "House", checked: false },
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
              className="mb-5 border-t border-line pt-5">
              <legend className="sr-only">{group.title}</legend>

              <p
                aria-hidden="true"
                className="mb-4 text-[13px] font-medium">
                {group.title}
              </p>

              <div className="flex flex-col gap-4">
                {group.options.map((option) => (
                  <label
                    key={option.label}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/80">
                    <input
                      type="checkbox"
                      defaultChecked={option.checked}

                      className="size-4 rounded accent-ink"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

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
          Every housing listing accepts student applicants.
          Review each home’s lease requirements before applying.
        </p>
      </div>
    </aside>
  );
}
