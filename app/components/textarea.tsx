import type { ReactNode, TextareaHTMLAttributes } from "react";

type TextareaProps =
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    children: ReactNode; // label text, same pattern as Textbox
  };

const css =
<<<<<<< HEAD
  "border rounded-md p-2 bg-white border-border-inputs resize-none";
=======
  "resize-none rounded-2xl border border-line bg-white px-4 py-3 text-sm leading-relaxed outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:ring-4 focus:ring-ink/5";
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068

export default function Textarea({
  children,
  id = "",
  className = "",
  ...props
}: TextareaProps) {
  return (
<<<<<<< HEAD
    <div className="flex flex-col w-full gap-3">
      <label htmlFor={id} className="text-xs font-semibold">
=======
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-ink">
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        {children}
      </label>
      <textarea
        id={id}
        className={`${css} ${className}`}
        {...props}
      />
    </div>
  );
}
