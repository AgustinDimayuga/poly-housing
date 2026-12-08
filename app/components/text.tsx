import type { ReactNode, InputHTMLAttributes } from "react";
<<<<<<< HEAD

=======
import { useId } from "react";
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
type TextboxProps = InputHTMLAttributes<HTMLInputElement> & {
  children: ReactNode;
};

<<<<<<< HEAD
const css = "border rounded-md p-2 bg-white border-border-inputs";

export default function Textbox({
  children,
  id = "",
=======
const css =
  "h-12 rounded-2xl border border-line bg-white px-4 text-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:ring-4 focus:ring-ink/5";

export default function Textbox({
  children,
  id,
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
  placeholder = "",
  type = "text",
  className = "",
  ...props
}: TextboxProps) {
<<<<<<< HEAD
  return (
    <div className="flex flex-col justify-self-auto w-full gap-3">
      <label htmlFor={id}>{children}</label>
      <input
        id={id}
=======
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
        {children}
      </label>
      <input
        id={inputId}
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
        type={type}
        placeholder={placeholder}
        className={`${css} ${className}`}
        {...props}
      />
    </div>
  );
}
