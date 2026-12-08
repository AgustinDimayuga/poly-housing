<<<<<<< HEAD
import Button from "../button";
import Textbox from "../text";
import Icon from "./icon";

export default function SearchBar() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-xl border border-border-inputs bg-white p-3">
      <div className="relative min-w-0 basis-full md:flex-1 md:basis-auto [&_label]:sr-only [&>div]:gap-0">
        <Icon
          name="search"
          className="pointer-events-none absolute top-3 left-3.5 text-poly-green-dark"
        />
        <Textbox
          id="browse-location"
          placeholder="San Luis Obispo, CA"
          className="h-10 w-full min-w-0 border-0! bg-poly-green-light! pl-10! text-xs">
          City, neighborhood, or address
        </Textbox>
      </div>
      <Button variant="white" disabled className="flex h-10 flex-1 items-center justify-center gap-2 px-3 text-xs font-medium md:flex-none">
        <Icon
          name="calendar"
          className="shrink-0 text-poly-green-dark"
        />
        Fall 2027
      </Button>
      <Button
        className="flex h-10 flex-1 items-center justify-center gap-2 px-4 text-xs font-semibold md:flex-none">
        <Icon name="arrow" />
        Search housing
      </Button>
    </div>
=======
import Form from "next/form";
import Button from "../button";
import Icon from "./icon-glyph";

type Current = {
  search: string;
  maxPrice: string;
  bedrooms: string;
  moveIn: string;
};
export default function SearchBar({current} : {current : Current}) {
  return (
    <Form
      key={`${current.maxPrice}|${current.bedrooms}|${current.moveIn}|${current.search}`}
      action="/listings"
      className="surface mt-8 flex flex-wrap items-center gap-2 rounded-[1.75rem] p-2 md:flex-nowrap md:rounded-full">
      <label htmlFor="browse" className="sr-only">
        City, neighborhood, or address
      </label>
      <div className="relative flex min-w-0 basis-full items-center md:flex-1 md:basis-auto">
        <Icon
          name="search"
          className="pointer-events-none absolute left-5 size-4 text-muted"
        />
        <input
          id="browse"
          name="search"
          aria-label="SearchBar"
          defaultValue={current.search}
          placeholder="Search a neighborhood, street or address"
          className="h-12 w-full min-w-0 rounded-full bg-paper pr-4 pl-12 text-sm outline-none transition-shadow placeholder:text-muted/80 focus:ring-4 focus:ring-ink/5"
        />
      </div>
      <Button variant="white" disabled className="h-12 flex-1 md:flex-none">
        <Icon name="calendar" className="size-4 shrink-0" />
        Fall 2027
      </Button>
      <Button
        type="submit"
        aria-label="SubmitSearch"
        className="h-12 flex-1 md:flex-none">
        Search housing
        <Icon name="arrow" className="size-4" />
      </Button>
    </Form>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
  );
}
