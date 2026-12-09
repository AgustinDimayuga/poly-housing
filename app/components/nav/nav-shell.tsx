"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useScene } from "../scene";
import Logo from "./logo";

type NavLink = { label: string; href: string };

type NavShellProps = {
  links: NavLink[];
  loggedIn: boolean;
  canPost: boolean;
  logoutAction: () => Promise<void>;
};

export default function NavShell({
  links,
  loggedIn,
  canPost,
  logoutAction
}: NavShellProps) {
  const pathname = usePathname();
  const scene = useScene();
  const [scrolled, setScrolled] = useState(false);
  // the mobile menu stays open only on the page it was opened from
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // light-on-dark nav over the home hero photo and any section that turns the page dark
  const onDark =
    ((pathname === "/" && !scrolled) || scene === "dark") && !open;

  const pill = onDark
    ? "glass-dark text-white ring-1 ring-white/15"
    : "glass text-ink ring-1 ring-ink/5 shadow-[0_8px_24px_-12px_rgb(18_20_18/0.25)]";

  const linkClass = (href: string) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return [
      "rounded-full px-4 py-2 text-sm transition-colors",
      active
        ? onDark
          ? "bg-white/20"
          : "bg-ink text-white"
        : onDark
          ? "hover:bg-white/15"
          : "hover:bg-ink/5"
    ].join(" ");
  };

  const cta = onDark
    ? "bg-white text-ink hover:bg-white/90"
    : "bg-ink text-white hover:bg-ink-soft";

  return (
    <header className="sticky top-0 z-50 h-20">
      <div className="shell flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Poly Housing home"
          className={`flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 transition-colors ${pill}`}>
          <Logo
            className={`size-8 ${onDark ? "text-ink" : "text-white"}`}
            bgClassName={onDark ? "fill-white" : "fill-ink"}
          />
          <span className="text-[15px] font-semibold tracking-tight">
            Poly Housing
          </span>
        </Link>

        {links.length > 0 && (
          <nav
            aria-label="Main"
            className={`absolute left-1/2 hidden -translate-x-1/2 rounded-full p-1.5 transition-colors md:block ${pill}`}>
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass(l.href)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="hidden items-center gap-2 md:flex">
          {loggedIn ? (
            <>
              {canPost && (
                <Link
                  href="/posting"
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${cta}`}>
                  + Post listing
                </Link>
              )}
              <form action={logoutAction}>
                <button
                  type="submit"
                  className={`rounded-full px-4 py-2.5 text-sm transition-colors ${pill}`}>
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-full px-4 py-2.5 text-sm transition-colors ${pill}`}>
                Log in
              </Link>
              <Link
                href="/signup"
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${cta}`}>
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpenPath(open ? null : pathname)}
          className={`grid size-11 place-items-center rounded-full md:hidden ${pill}`}>
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-transform ${open ? "top-1.25 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-transform ${open ? "top-1.25 -rotate-45" : "top-2.5"}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="shell md:hidden">
          <div className="glass mt-1 flex flex-col gap-1 rounded-3xl p-3 text-ink shadow-xl ring-1 ring-ink/5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-2xl px-4 py-3 text-base hover:bg-ink/5">
                {l.label}
              </Link>
            ))}
            {links.length > 0 && <hr className="my-1 border-line" />}
            {loggedIn ? (
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full rounded-full bg-ink px-4 py-3 text-sm font-medium text-white">
                  Log out
                </button>
              </form>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  className="rounded-full border border-line px-4 py-3 text-center text-sm font-medium">
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-ink px-4 py-3 text-center text-sm font-medium text-white">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
