"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../browse-listings/icon-glyph";

type Option = { value: string; label: string };

export default function FilterDropdown({
  name,
  label,
  options,
  defaultValue
}: {
  name: string;
  label: string;
  options: Option[];
  defaultValue: string;
}) {
  const [value, setValue] = useState(defaultValue);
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

  const selected = options.find((option) => option.value === value);

  return (
    <div ref={containerRef} className="relative min-w-0">
      <input type="hidden" name={name} value={value} />
      <label className="mb-2 block text-[13px] font-medium">
        {label}
      </label>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex h-12 w-full items-center justify-between gap-2 rounded-2xl border border-line bg-white px-4 text-left text-sm outline-none transition-[border-color,box-shadow] focus:border-ink focus:ring-4 focus:ring-ink/5">
        <span className="truncate">
          {selected?.label ?? "Select"}
        </span>
        <Icon
          name="chevron"
          className={`size-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute top-[calc(100%+0.5rem)] left-0 z-20 w-full space-y-1 rounded-2xl bg-white p-2 text-sm shadow-lg ring-1 ring-line">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              onClick={() => {
                setValue(option.value);
                setOpen(false);
              }}
              className={`block w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-sand ${
                option.value === value ? "bg-sand font-medium" : ""
              }`}>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
