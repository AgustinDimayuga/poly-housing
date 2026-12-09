import Button from "../button";
import Textbox from "../text";
import Icon from "./icon-glyph";
import Link from "next/link";
import Form from "next/form";

type Current = {
   minPrice: string;
   maxPrice: string;
   bedrooms: string ;
   bathrooms: string;
   minSqft: string;
   maxSqft: string;
   types: string[];
   amenities: string[];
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
          key={`${current.minPrice}|${current.maxPrice}|${current.bedrooms}|${current.bathrooms}|${current.minSqft}|${current.maxSqft}|${current.types.join(",")}|${current.amenities.join(",")}|${current.moveIn} | ${current.search}`}
          action="/listings"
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

          <div className="mb-5 grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-1 [&>div]:gap-2">
            <Textbox
              id="browse-min-rent"
              name="min_price"
              type="number"
              min="0"
              placeholder="e.g. 1000"
              defaultValue={current.minPrice}
              className="w-full">
              Min monthly rent
            </Textbox>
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
            <div className="grid grid-cols-5 gap-1 rounded-full bg-paper p-1 text-sm">
              {[
                { label: "Any", value: "" },
                { label: "1", value: "1" },
                { label: "2", value: "2" },
                { label: "3", value: "3" },
                { label: "4+", value: "4" },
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

          <fieldset className="mb-5 min-w-0">
            <legend className="mb-2 text-[13px] font-medium">
              Bathrooms
            </legend>
            <div className="grid grid-cols-5 gap-1 rounded-full bg-paper p-1 text-sm">
              {[
                { label: "Any", value: "" },
                { label: "1+", value: "1" },
                { label: "2+", value: "2" },
                { label: "3+", value: "3" },
                { label: "4+", value: "4" },
              ].map((opt) => (
                <label key={opt.label} className="cursor-pointer">
                  <input
                    type="radio"
                    name="bathrooms"
                    value={opt.value}
                    defaultChecked={current.bathrooms === opt.value}
                    className="peer sr-only"
                  />
                  <span className="grid h-10 place-items-center rounded-full transition-colors peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:bg-white">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mb-5 grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-1 [&>div]:gap-2">
            <Textbox
              id="browse-min-sqft"
              name="min_sqft"
              type="number"
              min="0"
              placeholder="e.g. 500"
              defaultValue={current.minSqft}
              className="w-full">
              Min sq. ft
            </Textbox>
            <Textbox
              id="browse-max-sqft"
              name="max_sqft"
              type="number"
              min="0"
              placeholder="e.g. 1500"
              defaultValue={current.maxSqft}
              className="w-full">
              Max sq. ft
            </Textbox>
          </div>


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
              name: "type",
              selected: current.types,
              options: [
                { label: "House", value: "House" },
                { label: "Apartment", value: "Apartment" },
                { label: "Studio", value: "Studio" }
              ]
            },
            {
              title: "Nice to have",
              name: "amenities",
              selected: current.amenities,
              options: [
                { label: "In-unit laundry", value: "In-unit laundry" },
                { label: "Parking included", value: "Parking" },
                { label: "Pets allowed", value: "Pets allowed" }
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
                      name={group.name}
                      value={option.value}
                      defaultChecked={group.selected.includes(option.value)}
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
