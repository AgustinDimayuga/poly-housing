"use client";

import Image from "next/image";
import Form from "next/form";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Icon from "../browse-listings/icon-glyph";
import LiveClock from "./live-clock";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative -mt-20 h-svh min-h-[640px] overflow-hidden bg-ink text-white">
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2400&q=80"
          alt="Sunlit living room with a sofa and plants"
          fill
          unoptimized
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="animate-ken-burns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/75" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="shell relative flex h-full flex-col justify-end pb-6">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0 xl:flex-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="glass-dark mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-white/90 ring-1 ring-white/15">
              <Icon name="cap" className="size-4" />
              Built by Cal Poly students
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease }}
              className="max-w-4xl text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.035em]">
              Off-campus living,
              <br />
              made <span className="font-serif font-normal italic">simple.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="w-full shrink-0 sm:max-w-md">
            <p className="mb-4 max-w-sm text-sm leading-relaxed text-white/75">
              Student-friendly homes and quarter-length subleases near
              Cal Poly, all in one place.
            </p>
            <Form
              action="/listings"
              className="glass-dark flex items-center gap-2 rounded-full p-1.5 ring-1 ring-white/15">
              <label htmlFor="hero-search" className="sr-only">
                Neighborhood, street or address
              </label>
              <Icon name="search" className="ml-3 size-4 shrink-0 text-white/70" />
              <input
                id="hero-search"
                name="search"
                placeholder="Neighborhood or street"
                className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-white outline-none placeholder:text-white/60"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-white/90">
                Search homes
              </button>
            </Form>
          </motion.div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/20 pt-5 font-mono text-[11px] tracking-wider text-white/80 uppercase sm:text-xs">
          <p className="flex gap-4 sm:gap-8">
            <span>San Luis Obispo</span>
            <LiveClock />
          </p>
          <p className="hidden md:block">Scroll to explore</p>
          <p className="flex gap-4 sm:gap-8">
            <span className="hidden sm:inline">Fall 2027</span>
            <span>[ Listings open ]</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
