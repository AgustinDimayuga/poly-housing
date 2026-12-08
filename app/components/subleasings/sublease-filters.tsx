import Icon from "../browse-listings/icon-glyph";

const chip =
  "inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm whitespace-nowrap ring-1 ring-line ring-inset transition-colors hover:bg-sand";

export default function SubleaseFilters() {
  return (
    <section
      aria-label="Sublease filters"
      className="mt-8 flex flex-wrap gap-2">
      <button type="button" className={`${chip} bg-ink! text-white ring-0 hover:bg-ink-soft!`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="size-4">
          <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        San Luis Obispo
      </button>
      <button type="button" className={chip}>
        <Icon name="calendar" className="size-4" />
        Summer 2027
      </button>
      <button type="button" className={chip}>
        Any budget
        <Icon name="chevron" className="size-4" />
      </button>
      <button type="button" className={chip}>
        Room or entire home
        <Icon name="chevron" className="size-4" />
      </button>
      <button type="button" className={`${chip} sm:ml-auto`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="size-4">
          <path d="M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 3v6m5 0v6m-9 0v6" />
        </svg>
        More filters
      </button>
    </section>
  );
}
