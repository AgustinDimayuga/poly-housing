type LogoProps = {
  className?: string;
  bgClassName?: string;
};

// Round brand mark: a roofline over a "P".
export default function Logo({
  className = "size-8 text-white",
  bgClassName = "fill-ink"
}: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`shrink-0 ${className}`}>
      <circle cx="16" cy="16" r="16" className={bgClassName} />
      <path
        d="M8.5 15 16 9l7.5 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 23v-7h4a2.5 2.5 0 0 1 0 5h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
