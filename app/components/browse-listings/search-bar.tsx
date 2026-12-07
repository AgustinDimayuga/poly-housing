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
  );
}
