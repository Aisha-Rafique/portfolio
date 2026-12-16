
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import profile from "../../public/assets/images/Aisha.jpeg";
import Experience from "@/components/Experience";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // Hero text moves upwards and fades.
  const textY = useSpring(
    useTransform(scrollYProgress, [0, 0.3, 0.55], [0, -140, -500]),
    { stiffness: 100, damping: 26 },
  )

  const textOpacity = useTransform(scrollYProgress, [0.45, 0.55], [1, 0.75]);

  // Black panels close the image.
  const coverExtent = useSpring(
    useTransform(scrollYProgress, [0.2, 0.85], ["0%", "50%"]),
    { stiffness: 100, damping: 26 },
  );

  // Experience starts entering when the square starts closing.
  const experienceY = useSpring(
    useTransform(scrollYProgress, [0.45, 1], ["45svh", "0svh"],),
    { stiffness: 100, damping: 26 },
  );

  return (
    <>
      {/* Hero scroll wrapper */}
      <div ref={heroRef} className="relative h-[200svh]">

        {/* Pinned hero */}
        <section className="sticky top-0 z-0 isolate flex h-svh w-full items-center justify-center overflow-hidden bg-background text-center text-foreground transition-colors duration-300">

          {/* Stationary profile image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[min(40vw,40rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
          >
            <Image
              src={profile}
              alt=""
              fill
              priority
              sizes="40vw"
              className="hero-image origin-top scale-150 object-cover object-top"
            />

            {/* Dark overlay */}
            <div className="hero-image-mask absolute inset-0" />

            {/* Black transition panels */}
            <motion.div
              className="absolute inset-x-0 top-0 bg-background"
              style={{ height: coverExtent }}
            />

            <motion.div
              className="absolute inset-x-0 bottom-0 bg-background"
              style={{ height: coverExtent }}
            />

            <motion.div
              className="absolute inset-y-0 left-0 bg-background"
              style={{ width: coverExtent }}
            />

            <motion.div
              className="absolute inset-y-0 right-0 bg-background"
              style={{ width: coverExtent }}
            />
          </div>

          {/* Hero text */}
          <motion.div
            className="hero-copy relative z-10 mx-auto w-full max-w-[90rem] px-6 text-left text-foreground sm:px-10 lg:px-16"
            style={{ y: textY, opacity: textOpacity }}
          >
            <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-foreground/75 sm:mb-6 sm:text-base">
              <span className="h-px w-8 bg-primary sm:w-12" aria-hidden="true" />
              Hello, I&apos;m
            </p>
            <h1 className="text-[clamp(5rem,15vw,13rem)] font-medium leading-[0.78] tracking-[-0.08em]">
              Aisha<span className="text-primary">!</span>
            </h1>
            <p className="hero-tagline mt-8 max-w-4xl text-[clamp(1.35rem,3.2vw,3.25rem)] font-medium leading-[1.08] tracking-tight">
              Front-end developer <span className="text-primary">&amp;</span> designer
              <span className="mt-2 block text-foreground/70">based in Germany</span>
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-base"
            >
              More about me
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
          </motion.div>

        </section>
      </div>

      {/* Experience overlaps the pinned hero */}
      <motion.div
        className="relative z-20 -mt-[100svh] bg-background text-foreground transition-colors duration-300"
        style={{ y: experienceY }}
      >
        <Experience />
      </motion.div>
    </>
  );
}
