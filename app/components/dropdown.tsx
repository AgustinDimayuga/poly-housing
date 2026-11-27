import { useState } from "react"
import Button from "./button";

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
        <div className="flex justify-center">
            <div className="relative inline-block text-left w-48">
                {/* Dropdown button */}
                <Button
                    type="button"
                    variant="primary"
                    className="inline-flex justify-center w-full"
                    onClick={toggleDropdown}
                >
                    {value ?? "Select Year"}
                </Button>

                {/* Dropdown menu */}
                {isOpen && (
                    <div className="origin-top-right absolute w-full
                                    mt-2 rounded-md
                                    shadow-lg bg-white ring-1 ring-black
                                    ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                            {years.map((year) => (
                                <button
                                    key={year}
                                    type="button"
                                    className="block w-full px-4 py-2
                                               text-sm text-black
                                               text-center
                                               hover:bg-gray-100"
                                    onClick={() => handleSelect(year)}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
