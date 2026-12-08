<<<<<<< HEAD
export default function Footer() {
  return (
    <footer className="border-t border-border-inputs">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 px-5 py-6 text-[11px] text-under-input sm:flex-row sm:px-8 lg:px-10">
        <p>
          PolyHousing · Off-campus housing for Cal Poly students
        </p>
        <div className="flex flex-wrap gap-5">
          {[
            "Help center",
            "Community guidelines",
            "Privacy"
          ].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
=======
import Link from "next/link";
import Logo from "../nav/logo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Find housing", href: "/listings" },
      { label: "Subleases", href: "/subleasings" },
      { label: "List a home", href: "/posting" }
    ]
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create an account", href: "/signup" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "#" },
      { label: "Community guidelines", href: "#" },
      { label: "Privacy", href: "#" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="mt-auto overflow-hidden bg-forest-deep text-white">
      <div className="shell pt-16 pb-8 md:pt-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)] md:gap-12">
          <div className="col-span-2 max-w-xs md:col-span-1">
            <div className="flex items-center gap-2.5">
              <Logo className="size-9 text-ink" bgClassName="fill-white" />
              <span className="text-lg font-semibold tracking-tight">
                Poly Housing
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Off-campus housing for Cal Poly students. Built and
              maintained by students in San Luis Obispo.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow text-white/40">{col.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="mt-16 font-serif text-[min(15vw,220px)] leading-[0.85] tracking-tight whitespace-nowrap text-white/[0.07] select-none">
          Poly <span className="italic">Housing</span>
        </p>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Poly Housing · San Luis Obispo, CA</p>
          <p className="font-mono uppercase tracking-wider">
            35.3050° N, 120.6625° W
          </p>
        </div>
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
      </div>
    </footer>
  );
}
