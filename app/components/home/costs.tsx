"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent
} from "react";
import Icon from "../browse-listings/icon-glyph";
import Logo from "../nav/logo";
import { setScene } from "../scene";

type Message = { from: "you" | "poly"; text: string };

type Slide = {
  title: string;
  body: string;
  photo: string;
  messages: Message[];
  showCosts?: boolean;
};

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const slides: Slide[] = [
  {
    title: "Utilities, estimated per home",
    body: "See what electricity, gas and internet usually run at each address, not a citywide guess.",
    photo: photo("1556912172-45b7abe8b7e1"),
    messages: [
      { from: "you", text: "Is water included in rent?" },
      { from: "poly", text: "Yes. Water, sewer & trash." },
      { from: "you", text: "And electricity?" },
      {
        from: "poly",
        text: "About $130 a month for the whole house."
      }
    ]
  },
  {
    title: "Deposits & fees, listed",
    body: "Security deposits and application fees are on every listing, so nothing new shows up at signing.",
    photo: photo("1600210492486-724fe5c67fb0"),
    messages: [
      { from: "you", text: "What do we pay before move-in?" },
      {
        from: "poly",
        text: "$3,600 refundable deposit + $35 application fee each."
      },
      { from: "you", text: "No surprises. Perfect." }
    ]
  },
  {
    title: "Split it before you sign",
    body: "Every listing breaks down rent, utilities, deposits and fees, so you and your roommates can split the bill before you sign, not after.",
    photo: photo("1570129477492-45c003edd2be"),
    messages: [
      { from: "you", text: "What's that per person?" }
    ],
    showCosts: true
  }
];

const costLines = [
  { label: "Base rent", amount: "$3,600" },
  { label: "Water, sewer & trash", amount: "Included" },
  { label: "Electricity & gas", amount: "~$130" },
  { label: "Internet", amount: "~$60" }
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Costs() {
  const ref = useRef<HTMLElement>(null);
  // dark while the section crosses the middle of the screen
  const dark = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const [[index, direction], setPage] = useState([0, 0]);
  const slide = slides[index];

  useEffect(() => {
    setScene(dark ? "dark" : null);
    return () => setScene(null);
  }, [dark]);

  const go = (step: number) =>
    setPage([
      (index + step + slides.length) % slides.length,
      step
    ]);

  const prev =
    slides[(index - 1 + slides.length) % slides.length];
  const next = slides[(index + 1) % slides.length];

  // Desktop: a round arrow follows the mouse across the carousel and points
  // toward the half it's in; clicking moves that way.
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [side, setSide] = useState<1 | -1>(1);
  const cursorX = useSpring(useMotionValue(0), {
    stiffness: 500,
    damping: 40
  });
  const cursorY = useSpring(useMotionValue(0), {
    stiffness: 500,
    damping: 40
  });
  // Touch: swipe sideways with a finger.
  const touchStart = useRef<{ x: number; y: number } | null>(
    null
  );

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
    setSide(e.clientX < rect.left + rect.width / 2 ? -1 : 1);
    setHovering(true);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    touchStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      go(side);
      return;
    }
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(e.clientY - start.y)
    ) {
      go(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Transparent pricing"
      className={`relative overflow-hidden pt-[45svh] pb-[60svh] transition-colors duration-700 md:pt-[75svh] md:pb-[100svh] ${
        dark ? "bg-forest text-white" : "bg-paper text-ink"
      }`}>
      {/* street-map texture, only on the dark background */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 [mask-image:radial-gradient(ellipse_60%_45%_at_50%_55%,black,transparent)] [background-image:repeating-linear-gradient(35deg,white_0_1px,transparent_1px_46px),repeating-linear-gradient(-55deg,white_0_1px,transparent_1px_92px)] ${
          dark ? "opacity-[0.1]" : "opacity-0"
        }`}
      />

      <div className="shell relative text-center">
        <p className="eyebrow mb-5 opacity-50">
          Transparent pricing
        </p>
        <h2 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.03em]">
          Know what you&apos;ll{" "}
          <span className="font-serif font-normal text-accent italic">
            really
          </span>{" "}
          pay.
        </h2>
      </div>

      <div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHovering(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (touchStart.current = null)}
        className="relative mt-14 touch-pan-y select-none md:mt-20 [@media(pointer:fine)]:cursor-none [@media(pointer:fine)]:[&_*]:cursor-none">
        <motion.div
          aria-hidden="true"
          style={{ x: cursorX, y: cursorY }}
          animate={{
            scale: hovering ? 1 : 0,
            opacity: hovering ? 1 : 0
          }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute top-0 left-0 z-20">
          <span className="grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-2xl">
            <Icon
              name="chevron"
              strokeWidth={1.25}
              className={`size-14 transition-transform duration-300 ${side < 0 ? "rotate-90" : "-rotate-90"}`}
            />
          </span>
        </motion.div>

        {/* neighbouring slides peeking in from the edges */}
        {[
          { s: prev, step: -1, edge: "-left-24" },
          { s: next, step: 1, edge: "-right-24" }
        ].map(({ s, step, edge }) => (
          <div
            key={step}
            aria-hidden="true"
            className={`absolute top-1/2 hidden h-[420px] w-56 -translate-y-1/2 overflow-hidden rounded-[2rem] opacity-40 xl:block ${edge}`}>
            <Image
              src={s.photo}
              alt=""
              fill
              unoptimized
              sizes="224px"
              className="object-cover"
            />
          </div>
        ))}

        <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-16 xl:px-40">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3
              key={slide.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease }}
              className="text-center text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.02em] lg:text-left">
              {slide.title}
            </motion.h3>
          </AnimatePresence>

          <div className="relative mx-auto h-[560px] w-[300px] overflow-hidden rounded-[2.5rem] bg-ink shadow-2xl ring-1 ring-white/15 sm:w-[340px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: `${d * 100}%` }),
                  center: { x: 0 },
                  exit: (d: number) => ({ x: `${d * -100}%` })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease }}
                className="absolute inset-0">
                <Image
                  src={slide.photo}
                  alt=""
                  fill
                  unoptimized
                  sizes="340px"
                  className="object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
                <Chat slide={slide} />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={slide.body}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 0.7, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, delay: 0.05, ease }}
              className="mx-auto max-w-sm text-center text-lg leading-relaxed lg:mx-0 lg:text-left">
              {slide.body}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === index}
            onClick={() => setPage([i, i > index ? 1 : -1])}
            className={`h-2 rounded-full bg-current transition-all duration-500 ${
              i === index
                ? "w-8"
                : "w-2 opacity-30 hover:opacity-60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

// Messages pop in one after another each time a slide appears.
function Chat({ slide }: { slide: Slide }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-4 text-[15px] leading-snug text-white">
      {slide.messages.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.35 + i * 0.35,
            ease
          }}
          className={
            m.from === "you" ? "self-end" : "self-start"
          }>
          {m.from === "poly" && (
            <p className="mb-1 flex items-center gap-1.5 text-xs text-white/60">
              <Logo
                className="size-4 text-ink"
                bgClassName="fill-white"
              />
              Poly Housing
            </p>
          )}
          <p
            className={`max-w-[240px] rounded-2xl px-4 py-2.5 ${
              m.from === "you"
                ? "rounded-br-md bg-white text-ink"
                : "glass-dark rounded-bl-md ring-1 ring-white/10"
            }`}>
            {m.text}
          </p>
        </motion.div>
      ))}

      {slide.showCosts && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease }}
          className="rounded-[1.5rem] bg-paper p-4 text-ink">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Cedar House</p>
            <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium">
              3 bd · 2 ba
            </span>
          </div>
          <p className="text-xs text-muted">
            1248 Cedar St · Anholm
          </p>
          <dl className="mt-3 space-y-1.5 text-[13px]">
            {costLines.map((l) => (
              <div
                key={l.label}
                className="flex justify-between gap-4">
                <dt className="text-muted">{l.label}</dt>
                <dd className="font-medium">{l.amount}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 rounded-xl bg-ink px-3.5 py-3 text-white">
            <p className="text-[10px] tracking-wider text-white/60 uppercase">
              Est. monthly total
            </p>
            <p className="text-2xl font-medium tracking-tight">
              $3,790
            </p>
            <p className="text-xs text-white/60">
              ≈ $1,263 each with 3 roommates
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
