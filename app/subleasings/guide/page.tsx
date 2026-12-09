import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/browse-listings/footer";
import Icon from "../../components/browse-listings/icon-glyph";
import SubleaseChecklist from "../../components/subleasings/sublease-checklist";

export const metadata: Metadata = {
  title: "How to sublease safely | PolyHousing",
  description:
    "What to confirm with your landlord, how to protect your deposit, and a checklist for handing off your lease to another student."
};

export default function SubleaseGuidePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="shell pt-10 pb-24 md:pt-16">
        <Link
          href="/subleasings"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-line ring-inset transition-colors hover:bg-sand">
          <Icon name="arrow" className="size-4 rotate-180" />
          Back to subleases
        </Link>

        <section className="mt-8 max-w-2xl">
          <p className="eyebrow mb-4 text-brand">Student to student</p>
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            Subleasing without the surprises.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Leaving for a semester abroad, an internship, or
            graduating early doesn’t mean breaking your lease.
            It means finding someone to carry it for a while —
            cleanly, with the landlord in the loop, and with
            your deposit protected either way.
          </p>
        </section>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <article className="min-w-0 space-y-10">
            <section>
              <h2 className="text-2xl font-medium tracking-tight">
                Before you list it
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Start with your lease, not with a photo of
                  your room. Most leases either prohibit
                  subletting entirely or require the landlord’s
                  written sign-off first. Skipping this step is
                  the single most common way subleases go
                  wrong — not because the arrangement itself was
                  bad, but because the landlord found out after
                  the fact.
                </p>
                <p>
                  If your lease is silent on subletting, that’s
                  not the same as permission. Ask anyway, and
                  get the answer in writing — a text or email
                  confirming it’s fine is enough. A verbal
                  “sure, go ahead” won’t help you if there’s a
                  dispute three months later.
                </p>
                <p>
                  Know your numbers before you post: what rent
                  you’re charging, whether it matches what
                  you’re actually paying, and whether the
                  deposit is changing hands or staying put with
                  you until the original lease ends.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight">
                Before you sign anything
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Once you’ve found someone, write down the
                  terms before either of you gets comfortable
                  with a handshake agreement. The dates, the
                  rent, who holds the security deposit, and what
                  happens if they need to back out early. It
                  doesn’t need to be a lawyer’s document — a
                  shared doc both of you sign is enough to
                  settle most disagreements before they start.
                </p>
                <p>
                  The deposit is where most sublease conflicts
                  actually happen. Decide explicitly: does the
                  new tenant pay you a deposit directly, or do
                  you stay the one financially responsible to
                  the landlord the whole time? Either works —
                  but only one of you should be confused about
                  which it is.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight">
                On handoff day
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Walk the unit together before they move in and
                  take photos — every room, existing damage,
                  what’s already dirty or broken. It’s tedious
                  and it’s the only record either of you will
                  have if the landlord disputes something at the
                  end of the lease.
                </p>
                <p>
                  Hand off more than keys: parking passes,
                  laundry cards, Wi-Fi password, trash pickup
                  day, and the maintenance contact. These are
                  the things you only learn by living somewhere,
                  and the next tenant won’t think to ask until
                  they’re already stuck.
                </p>
              </div>
            </section>

            <section className="rounded-[1.75rem] bg-forest p-6 text-white md:p-8">
              <p className="flex items-start gap-4 text-sm leading-relaxed text-white/85">
                <Icon
                  name="cap"
                  className="mt-0.5 size-5 shrink-0 text-accent"
                />
                This is general guidance, not legal advice.
                Lease terms and local tenant law vary — when in
                doubt, ask your landlord directly or check with
                Cal Poly’s{" "}
                <span className="font-medium text-white">
                  Legal Resource Center
                </span>{" "}
                before you sign.
              </p>
            </section>
          </article>

          <aside className="lg:sticky lg:top-24">
            <SubleaseChecklist />
          </aside>
        </div>

        <section className="mt-12 flex flex-col items-start gap-5 rounded-[1.75rem] bg-paper p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-medium tracking-tight">
              Ready to hand off your lease?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Post your room or unit with clear dates and let
              students browse it directly.
            </p>
          </div>
          <Link
            href="/subleasings/post"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink-soft">
            <Icon name="plus" className="size-4" />
            Post a sublease
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
