"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./icon-glyph";

export const defaultSortOptions: [string, string][] = [
  ["recent", "Recently posted"],
  ["price_asc", "Price: Low to high"],
  ["price_desc", "Price: High to low"],
  ["move_in", "Move-in date"]
];

export default function SortSelect({
  current,
  options = defaultSortOptions,
  defaultValue = "recent"
}: {
  current: string;
  options?: [string, string][];
  defaultValue?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function select(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === defaultValue) params.delete("sort");
    else params.set("sort", value);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    setOpen(false);
  }

  const selected = options.find(([value]) => value === current) ?? options[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1.5 rounded-full bg-white pr-3 pl-4 text-sm ring-1 ring-line ring-inset transition-colors hover:bg-sand">
        <span className="text-muted">Sort:</span>
        <span className="font-medium">{selected[1]}</span>
        <Icon
          name="chevron"
          className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute top-[calc(100%+0.5rem)] right-0 z-20 w-52 space-y-1 rounded-2xl bg-white p-2 text-sm shadow-lg ring-1 ring-line">
          {options.map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="option"
              aria-selected={value === current}
              onClick={() => select(value)}
              className={`block w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-sand ${
                value === current ? "bg-sand font-medium" : ""
              }`}>
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
