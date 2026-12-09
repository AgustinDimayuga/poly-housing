"use client";

import Button from "../components/button";
import AuthPanel from "../components/auth-panel";
import Textbox from "../components/text";
import Textarea from "../components/textarea";
import Bubble_text from "../components/bubble";
import Link from "next/link";
import React from "react";
import type { FormEvent } from "react";
import { signup } from "./signup";
import DropDown from "../components/dropdown";

type Role = "STUDENT" | "REALTOR";

export default function Home() {
  const [gradYear, setGradYear] = React.useState<number | null>(
    null
  );
  const [role, setRole] = React.useState<Role>("STUDENT");
  const [ifMatching, setifMatching] = React.useState(true);
  const [error, setError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const password = String(form.get("password"));
    if (password !== String(form.get("confirmpass"))) {
      setifMatching(false);
      return;
    }
    setifMatching(true);

    if (password.length < 8 || !/[0-9\W_]/.test(password)) {
      setError(
        "Password needs 8+ characters and a number or symbol."
      );
      return;
    }

    if (role === "STUDENT" && gradYear === null) {
      setError("Please select your graduation year.");
      return;
    }

    const licenseNum = String(
      form.get("licenseNum") ?? ""
    ).trim();
    const licenseState = String(form.get("licenseState") ?? "")
      .trim()
      .toUpperCase();
    if (role === "REALTOR") {
      if (!licenseNum) {
        setError("Enter your real estate license number.");
        return;
      }
      if (licenseState.length !== 2) {
        setError(
          "Enter your license state as a 2-letter abbreviation."
        );
        return;
      }
    }
    setError("");

    const base = {
      name: `${form.get("fname")} ${form.get("lname")}`.trim(),
      email: String(form.get("email")).trim().toLowerCase(),
      password,
      role
    };

    const bio = String(form.get("bio") ?? "").trim();
    const officeLocation = String(
      form.get("officeLocation") ?? ""
    ).trim();

    const payload =
      role === "STUDENT"
        ? { ...base, grad_year: gradYear, campus_id: 2 }
        : {
            ...base,
            license_num: licenseNum,
            license_state: licenseState,
            bio: bio || undefined,
            office_location: officeLocation || undefined
          };

    setSubmitting(true);
    try {
      const result = await signup(payload);
      if (result?.error) setError(result.error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="shell grid flex-1 items-start gap-10 pt-6 pb-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <form
        className="mx-auto flex w-full max-w-lg animate-fade-up flex-col gap-5 py-8"
        onSubmit={createUser}>
        <div className="mb-2">
          <Bubble_text variant="Message">
            Built around student life
          </Bubble_text>
          <h1 className="mt-6 text-[clamp(2.5rem,5vw,3.75rem)] leading-[1] font-medium tracking-[-0.035em]">
            Create your{" "}
            <span className="font-serif font-normal italic">
              account
            </span>
          </h1>
          <p className="mt-4 text-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              Log in
            </Link>
          </p>
        </div>

        <fieldset>
          <legend className="mb-2 text-[13px] font-medium">
            I&apos;m here as a…
          </legend>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-white p-1 ring-1 ring-line ring-inset">
            {(
              [
                ["STUDENT", "Student"],
                ["REALTOR", "Realtor"]
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={role === value}
                onClick={() => setRole(value)}
                className={`h-11 rounded-full text-sm font-medium transition-colors ${
                  role === value
                    ? "bg-ink text-white"
                    : "text-muted hover:text-ink"
                }`}>
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-5 sm:flex-row">
          <Textbox
            placeholder="First name"
            name="fname"
            required>
            First Name
          </Textbox>

          <Textbox
            placeholder="Last name"
            name="lname"
            required>
            Last Name
          </Textbox>
        </div>

        <Textbox
          placeholder="you@calpoly.edu"
          type="email"
          name="email"
          required>
          Email
        </Textbox>

        <div className="flex flex-col gap-5 sm:flex-row">
          <Textbox
            placeholder="••••••••"
            type="password"
            name="password"
            required>
            Password
          </Textbox>

          <Textbox
            placeholder="••••••••"
            className={!ifMatching ? "border-red-500" : ""}
            type="password"
            name="confirmpass"
            required>
            Confirm Password
          </Textbox>
        </div>
        {!ifMatching ? (
          <p className="-mt-2 text-sm text-red-600">
            Passwords must match
          </p>
        ) : (
          <p className="-mt-2 text-sm text-muted">
            At least 8 characters with a number or symbol
          </p>
        )}

        {role === "STUDENT" && (
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium">
              Graduation year
            </span>
            <DropDown value={gradYear} onChange={setGradYear} />
          </div>
        )}

        {role === "REALTOR" && (
          <>
            <div className="flex flex-col gap-5 sm:flex-row">
              <Textbox
                placeholder="e.g. 01234567"
                name="licenseNum"
                required>
                License number
              </Textbox>

              <Textbox
                placeholder="CA"
                name="licenseState"
                maxLength={2}
                className="uppercase"
                required>
                License state
              </Textbox>
            </div>

            <Textbox
              placeholder="San Luis Obispo, CA"
              name="officeLocation">
              Office location (optional)
            </Textbox>

            <Textarea
              placeholder="A short introduction for your listings"
              name="bio"
              rows={3}>
              Bio (optional)
            </Textarea>
          </>
        )}

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            className="size-4 accent-ink"
            name="wantupdates"
          />
          Send me housing updates by email (optional)
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <Button
          variant="primary"
          size="lg"
          aria-label="Create Account"
          className="mt-2 w-full"
          loading={submitting}
          type="submit">
          {submitting ? "Creating account…" : "Create Account"}
        </Button>
      </form>

      <AuthPanel
        src="/polyhouse-signup.jpg"
        alt="Picture of House">
        <h2 className="max-w-md text-4xl leading-[1.05] font-medium tracking-tight">
          Your off-campus search,{" "}
          <span className="font-serif font-normal italic">
            all in one place.
          </span>
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            [
              "Keep your shortlist together",
              "Save homes and notes for your roommate group"
            ],
            [
              "Connect with the right person",
              "Reach realtors and students directly"
            ],
            [
              "Plan for your move-in",
              "Search by dates, not just immediate vacancies"
            ]
          ].map(([title, body]) => (
            <li
              key={title}
              className="glass-dark rounded-2xl p-4 ring-1 ring-white/15">
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </AuthPanel>
    </main>
  );
}
