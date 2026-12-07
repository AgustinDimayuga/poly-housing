import type { ReactNode, InputHTMLAttributes } from "react";
import { useId } from "react";
type TextboxProps = InputHTMLAttributes<HTMLInputElement> & {
  children: ReactNode;
};

const css =
  "h-12 rounded-2xl border border-line bg-white px-4 text-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:ring-4 focus:ring-ink/5";

export default function Textbox({
  children,
  id,
  placeholder = "",
  type = "text",
  className = "",
  ...props
}: TextboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
        {children}
      </label>
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        className={`${css} ${className}`}
        {...props}
      />
    </div>
  );
}
