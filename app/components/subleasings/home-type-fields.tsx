"use client";

import { useState } from "react";

const homeTypeOptions = [
  { label: "Any", value: "" },
  { label: "Room", value: "room" },
  { label: "Unit", value: "entire" }
];

const bedroomOptions = [
  { label: "Any", value: "" },
  { label: "1+", value: "1" },
  { label: "2+", value: "2" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" }
];

const pill =
  "grid h-10 place-items-center rounded-full px-1 text-center transition-colors peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:bg-white";

export default function HomeTypeFields({
  defaultHomeType,
  defaultBedrooms
}: {
  defaultHomeType: string;
  defaultBedrooms: string;
}) {
  const [homeType, setHomeType] = useState(defaultHomeType);

  return (
    <>
      <fieldset className="mb-5 min-w-0 sm:col-span-2 lg:col-span-1">
        <legend className="mb-2 text-[13px] font-medium">
          Room or unit
        </legend>
        <div className="grid grid-cols-3 gap-1 rounded-full bg-paper p-1 text-sm">
          {homeTypeOptions.map((opt) => (
            <label key={opt.label} className="cursor-pointer">
              <input
                type="radio"
                name="home_type"
                value={opt.value}
                checked={homeType === opt.value}
                onChange={() => setHomeType(opt.value)}
                className="peer sr-only"
              />
              <span className={pill}>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {homeType !== "room" && (
        <fieldset className="mb-5 min-w-0 sm:col-span-2 lg:col-span-1">
          <legend className="mb-2 text-[13px] font-medium">
            Bedrooms
          </legend>
          <div className="grid grid-cols-5 gap-1 rounded-full bg-paper p-1 text-sm">
            {bedroomOptions.map((opt) => (
              <label key={opt.label} className="cursor-pointer">
                <input
                  type="radio"
                  name="bedrooms"
                  value={opt.value}
                  defaultChecked={defaultBedrooms === opt.value}
                  className="peer sr-only"
                />
                <span className={pill}>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </>
  );
}
