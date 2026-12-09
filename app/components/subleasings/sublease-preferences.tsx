import Form from "next/form";
import Link from "next/link";
import Button from "../button";
import Textbox from "../text";
import Icon from "../browse-listings/icon-glyph";
import { amenities } from "../../posting/fields";
import { upcomingTerms } from "../../subleasings/terms";
import FilterDropdown from "./filter-dropdown";
import HomeTypeFields from "./home-type-fields";

type Current = {
  homeType: string;
  maxPrice: string;
  bedrooms: string;
  term: string;
  furnished: string;
  amenities: string[];
  search: string;
};

export default function SubleasePreferences({
  current
}: {
  current: Current;
}) {
  const termOptions = [
    { value: "", label: "Any semester" },
    ...upcomingTerms().map((term) => ({
      value: term.value,
      label: term.label
    }))
  ];

  return (
    <aside>
      <section className="surface p-6" aria-labelledby="preferences-title">
        <h2
          id="preferences-title"
          className="text-xl font-medium tracking-tight">
          Your preferences
        </h2>
        <Form
          key={`${current.homeType}|${current.maxPrice}|${current.bedrooms}|${current.term}|${current.furnished}|${current.amenities.join(",")}|${current.search}`}
          action="/subleasings"
          className="mt-5 grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-1">
          <input type="hidden" name="search" value={current.search} />
          <div className="mb-5 flex items-center justify-between text-xs sm:col-span-2 lg:col-span-1">
            <p className="text-muted">Refine your search</p>
            <Link
              href="/subleasings"
              className="rounded-full px-2.5 py-1 font-medium text-brand hover:bg-sand">
              Reset
            </Link>
          </div>

          <HomeTypeFields
            defaultHomeType={current.homeType}
            defaultBedrooms={current.bedrooms}
          />

          <div className="mb-5 [&>div]:gap-2">
            <Textbox
              id="sublease-max-rent"
              name="max_price"
              type="number"
              min="0"
              placeholder="e.g. 1500"
              defaultValue={current.maxPrice}
              className="w-full">
              Max monthly rent
            </Textbox>
          </div>

          <div className="mb-5 min-w-0">
            <FilterDropdown
              name="term"
              label="Semester"
              options={termOptions}
              defaultValue={current.term}
            />
          </div>

          <fieldset className="mb-5 border-t border-line pt-5 sm:col-span-2 lg:col-span-1">
            <legend className="sr-only">Nice to have</legend>
            <p aria-hidden="true" className="mb-4 text-[13px] font-medium">
              Nice to have
            </p>
            <div className="flex flex-col gap-3">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/80">
                <input
                  type="checkbox"
                  name="furnished"
                  value="yes"
                  defaultChecked={current.furnished === "yes"}
                  className="size-4 rounded accent-ink"
                />
                Furnished
              </label>
              {amenities.map(([key, label]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/80">
                  <input
                    type="checkbox"
                    name="amenities"
                    value={label}
                    defaultChecked={current.amenities.includes(label)}
                    className="size-4 rounded accent-ink"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <Button
            type="submit"
            variant="primary"
            className="w-full sm:col-span-2 lg:col-span-1">
            Apply filters
          </Button>
        </Form>
      </section>
      <div className="mt-4 hidden rounded-[1.75rem] bg-forest p-6 text-white lg:block">
        <Icon name="cap" className="mb-4 size-6 text-accent" />
        <h3 className="mb-2 text-base font-medium">
          Students are welcome here.
        </h3>
        <p className="text-sm leading-relaxed text-white/65">
          Every sublease accepts student applicants. Confirm
          dates, cost and the handoff before committing.
        </p>
      </div>
    </aside>
  );
}
