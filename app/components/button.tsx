<<<<<<< HEAD
import type { ButtonHTMLAttributes} from "react";

type ButtonVariant = "primary" | "secondary"| "white";


type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "rounded-md p-1 bg-poly-green-dark text-white active:bg-green-button-click",
  secondary:"random shi ",
  white: "rounded-md p-1 bg-white text-black border border-border-inputs active:bg-poly-green-light"

};

=======
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "white";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  secondary: "bg-brand text-white hover:bg-forest",
  white:
    "bg-white text-ink ring-1 ring-line ring-inset hover:bg-sand"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base"
};
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068

export default function Button({
  children,
  variant = "primary",
<<<<<<< HEAD
=======
  size = "md",
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
<<<<<<< HEAD
      type={type} className={[variantClasses[variant], className].join(" ")} {...props}>{children}</button>
=======
      type={type}
      className={[base, variantClasses[variant], sizeClasses[size], className].join(" ")}
      {...props}>
      {children}
    </button>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
  );
}
