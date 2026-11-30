"use client"

import  Link  from "next/link"
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Button from "./components/button";

export default function HeroPage(){
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Instagram placeholder images
  const instagramImages = [
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
    "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80",
    "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&q=80",
  ];

  return (
    <div>
      {/* Hero Section — Full Viewport */}
      <section ref={heroRef} className="relative h-[105svh] -mt-16 md:-mt-20 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroImageY }}>
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
            alt="Curated home lifestyle"
            className="w-full h-[120%] object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-charcoal/10 to-charcoal/50" />
        </motion.div>

        <motion.div
          className="relative container-full -mt-[1%] flex flex-col justify-end pb-20 ml-25 md:pb-28 pt-16 md:pt-20"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="max-w-3xl"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-[11px] font-semibold tracking-[0.3em] uppercase text-white/70 mb-6"
            >
              Curated for Easy Living Search
            </motion.p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-white mb-8 leading-[0.9] tracking-tight">
              Poly
              <br />
              <span className="italic font-normal">Housing</span>
            </h1>
            <p className="text-base md:text-lg text-white/80 mb-10 leading-relaxed max-w-lg">
              Student-friendly homes and Semester-length subleases near Cal Poly,
              all in one place. Find your next spot in SLO without the stress.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row"
              transition={{duration:0.5}}
              whileHover={{scale: 1.01}}
              >
              <Button
                variant="primary"
                className= "px-10 py-6 text-sm tracking-[0.15em] ml-[2%] mt-[18%] hover:bg-signup-title-green rounded-xl"
              >
                <Link href="/signup">
                  Search Now
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section className="py-24 md:py-32 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-6">
            About Poly Housing
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.3] mb-8">
            Finding a place near campus shouldn't feel like a{" "}
            <span className="italic">second major</span>.
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
            Poly Housing is built by Cal Poly students to make the San Luis Obispo
            housing search simpler. Browse student-friendly homes, find Semester-length
            subleases, and connect directly with owners, realtors, and other students,
            all in one place, so you can spend less time scrolling listings and more
            time enjoying SLO.
          </p>
            {/* <Button
                variant="primary"
              className="rounded-none px-10 py-6 text-sm tracking-[0.15em] uppercase"
            >
              <Link href="/">
                Read Our Story
              </Link>
            </Button> */}
          </motion.div>
        </div>
      </section>

      {/* Follow Us / Instagram Section */}
      <section className="py-20 md:py-28">
        <div className="container-full">
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-3">
              Follow Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              @
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Join our community and get inspired by curated spaces and behind-the-scenes moments.
            </p>
          </motion.div> */}

          {/* Instagram Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
            {instagramImages.map((image, index) => (
              <motion.a
                key={index}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="relative aspect-square overflow-hidden group cursor-pointer"
              >
                <img
                  src={image}
                  alt="Instagram post"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
