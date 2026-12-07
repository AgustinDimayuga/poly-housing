import type { ReactNode, TextareaHTMLAttributes } from "react";

type TextareaProps =
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    children: ReactNode; // label text, same pattern as Textbox
  };

const css =
  "resize-none rounded-2xl border border-line bg-white px-4 py-3 text-sm leading-relaxed outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:ring-4 focus:ring-ink/5";

export default function Textarea({
  children,
  id = "",
  className = "",
  ...props
}: TextareaProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-ink">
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
