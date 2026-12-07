"use client";

import Textbox from "../components/text";
import Button from "../components/button";
import AuthPanel from "../components/auth-panel";
import Link from "next/link";
import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    login,
    {}
  );

  return (
    <main className="shell grid flex-1 gap-10 pt-6 pb-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex items-center justify-center py-10">
        <form
          className="flex w-full max-w-md animate-fade-up flex-col gap-5"
          action={formAction}>
          <div className="mb-4">
            <p className="eyebrow mb-4 text-brand">Welcome back</p>
            <h1 className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[1] font-medium tracking-[-0.035em]">
              Login to Poly<span className="font-serif font-normal italic">Housing</span>
            </h1>
            <p className="mt-4 text-muted">
              New here?{" "}
              <Link
                href="/signup"
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                Create an account
              </Link>
            </p>
          </div>

          <Textbox
            name="email"
            type="email"
            placeholder="you@calpoly.edu"
            defaultValue={state.email}
            required>
            Email address
          </Textbox>

          <Textbox name="password" type="password" placeholder="••••••••" required>
            Password
          </Textbox>

          {state.error && (
            <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {state.error}
            </p>
          )}

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
            <input
              type="checkbox"
              className="size-4 accent-ink"
              name="stay"
            />
            Stay logged in
          </label>

          <Button
            variant="primary"
            size="lg"
            aria-label="Log in"
            className="mt-2 w-full"
            disabled={isPending}
            type="submit">
            {isPending ? "Logging in…" : "Log in"}
          </Button>
        </form>
      </div>

      <AuthPanel
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
        alt="Bright living room with a sofa">
        <p className="max-w-md text-3xl leading-tight font-medium tracking-tight">
          “We found our place for junior year in a weekend.{" "}
          <span className="font-serif font-normal italic">No stress.</span>”
        </p>
        <p className="mt-4 text-sm text-white/70">
          Maya R. · Environmental Engineering
        </p>
      </AuthPanel>
    </main>
  );
}
