
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import cars from "../data/cars";

function Featured({ onSelect }) {
  const sectionRef = useRef(null);

  const featuredCar =
    cars.find((car) => car.brand === "LAMBORGHINI") || cars[2];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Cinematic image movement
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [1.18, 1, 1.12]
  );

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [70, -70]
  );

  // Typography movement
  const titleY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [70, 0, -50]
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.75, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-white md:px-16 md:py-36"
    >

      {/* Background Decoration */}
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-neutral-700/10 blur-[130px]" />

      {/* Top Label */}
      <div className="relative z-10 mb-16 flex items-center justify-between border-b border-white/10 pb-6">

        <p className="text-[10px] tracking-[0.4em] text-neutral-500">
          01 — FEATURED MASTERPIECE
        </p>

        <p className="text-[10px] tracking-[0.3em] text-neutral-600">
          VELTRON SELECT
        </p>

      </div>

      {/* Main Heading */}
      <motion.div
        style={{
          y: titleY,
          opacity: titleOpacity,
        }}
        className="relative z-10 mb-14"
      >
        <p className="mb-6 text-[10px] tracking-[0.5em] text-neutral-500">
          ENGINEERING BEYOND LIMITS
        </p>

        <h2 className="text-5xl font-light leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
          MORE THAN
          <br />

          <span className="metallic-text font-bold">
            A MACHINE.
          </span>
        </h2>

        <p className="mt-7 max-w-md text-sm leading-7 text-neutral-500">
          An extraordinary fusion of design, innovation
          and performance. Discover a masterpiece
          engineered to redefine the road.
        </p>
      </motion.div>

      {/* Cinematic Car Showcase */}
      <div className="relative isolate mt-20">

        {/* Giant Background Typography */}
        <div className="pointer-events-none absolute -top-12 left-0 z-0 w-full overflow-hidden">
          <p className="whitespace-nowrap text-[18vw] font-black leading-none tracking-tighter text-white/[0.035]">
            REVUELTO
          </p>
        </div>

        {/* Image Container */}
        <div className="relative h-[420px] overflow-hidden bg-[#101010] sm:h-[540px] md:h-[700px]">

          <motion.img
            src={featuredCar.image}
            alt="Lamborghini Sian"
            style={{
              scale: imageScale,
              y: imageY,
            }}
            className="h-full w-full object-cover"
          />

          {/* Cinematic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

          {/* Top Corner Label */}
          <div className="absolute left-6 top-7 sm:left-10">
            <p className="text-[9px] tracking-[0.4em] text-white/60">
              THE NEW ERA OF PERFORMANCE
            </p>
          </div>

          {/* Image Details */}
          <div className="absolute bottom-8 left-6 right-6 flex flex-col justify-between gap-8 sm:bottom-12 sm:left-10 sm:right-10 md:flex-row md:items-end">

            <div>
              <p className="mb-4 text-[10px] tracking-[0.45em] text-neutral-400">
                LAMBORGHINI
              </p>

              <h3 className="text-4xl font-bold tracking-wider sm:text-6xl md:text-7xl">
                REVUELTO<span className="text-neutral-400">.</span>
              </h3>

              <p className="mt-3 text-[10px] tracking-[0.3em] text-neutral-400">
                V12 HYBRID SUPER SPORTS CAR
              </p>
            </div>

            <button
              onClick={() => onSelect?.(featuredCar)}
              className="group flex w-fit items-center gap-8 border border-white/50 bg-black/20 px-6 py-4 text-[9px] tracking-[0.25em] backdrop-blur-sm transition-all duration-500 hover:bg-white hover:text-black"
            >
              EXPLORE MASTERPIECE

              <span className="text-xl transition-transform duration-500 group-hover:translate-x-2">
                ↗
              </span>
            </button>

          </div>

        </div>
      </div>

      {/* Specification Section */}
      <div className="relative z-10 mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <SpecCard
          number="01"
          label="POWERTRAIN"
          value="V12"
          detail="Naturally aspirated hybrid engine"
        />

        <SpecCard
          number="02"
          label="MAXIMUM POWER"
          value="1,015"
          unit="CV"
          detail="Combined system output"
        />

        <SpecCard
          number="03"
          label="ACCELERATION"
          value="2.5"
          unit="SEC"
          detail="0–100 km/h"
        />

      </div>

      {/* Bottom Statement */}
      <div className="relative mt-32 overflow-hidden border-t border-white/10 pt-16 text-center">

        <p className="text-[9px] tracking-[0.5em] text-neutral-600">
          NOT BUILT TO FOLLOW
        </p>

        <h3 className="mt-7 text-3xl font-light tracking-wide sm:text-5xl md:text-6xl">
          BUILT TO{" "}
          <span className="metallic-text font-bold">
            LEAD.
          </span>
        </h3>

        <p className="mx-auto mt-6 max-w-sm text-xs leading-7 text-neutral-600">
          Where extraordinary engineering meets
          uncompromising automotive design.
        </p>

      </div>

    </section>
  );
}


/* Specification Card */

function SpecCard({ number, label, value, unit, detail }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="group relative overflow-hidden border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:border-white/30 hover:bg-white/[0.05] sm:p-9"
    >
      <div className="mb-10 flex items-center justify-between">
        <span className="text-[9px] tracking-[0.3em] text-neutral-600">
          {number}
        </span>

        <span className="h-px w-10 bg-neutral-700 transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
      </div>

      <p className="mb-5 text-[9px] tracking-[0.3em] text-neutral-500">
        {label}
      </p>

      <div className="flex items-baseline gap-2">
        <h4 className="text-4xl font-light tracking-tight sm:text-5xl">
          {value}
        </h4>

        {unit && (
          <span className="text-sm tracking-widest text-neutral-500">
            {unit}
          </span>
        )}
      </div>

      <p className="mt-5 text-[10px] text-neutral-600">
        {detail}
      </p>
    </motion.div>
  );
}

export default Featured;
