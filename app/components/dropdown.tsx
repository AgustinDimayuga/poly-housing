import { useState } from "react"
import Icon from "./browse-listings/icon-glyph";

type DropdownProps = {
    value: number | null;
    onChange: (year: number) => void;
};

export default function Dropdown({ value, onChange }: DropdownProps) {
    const [isOpen, setisOpen] = useState(false);

    const years = [2027, 2028, 2029, 2030];

    const toggleDropdown = () => {
        setisOpen(!isOpen)
    }

    const handleSelect = (year: number) => {
        onChange(year);
        setisOpen(false);
    };

    return (
        <div className="relative w-full sm:w-52">
            {/* Dropdown button */}
            <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={toggleDropdown}
                className="flex h-12 w-full items-center justify-between rounded-2xl border border-line bg-white px-4 text-sm transition-colors hover:border-ink/30"
            >
                <span className={value ? "text-ink" : "text-muted"}>
                    {value ? `Class of ${value}` : "Graduation year"}
                </span>
                <Icon name="chevron" className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown menu */}
            {isOpen && (
                <ul
                    role="listbox"
                    className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-line"
                >
                    {years.map((year) => (
                        <li key={year}>
                            <button
                                type="button"
                                role="option"
                                aria-selected={value === year}
                                className={`w-full rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                                    value === year ? "bg-ink text-white" : "hover:bg-sand"
                                }`}
                                onClick={() => handleSelect(year)}
                            >
                                Class of {year}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
