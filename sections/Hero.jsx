
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  const heroRef = useRef(null);

  // Track hero section scroll progress
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // Car moves closer to the camera
  const carScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.5]
  );

  const carY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -50]
  );

  // Text animations
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, 0]
  );

  const textY = useTransform(
    scrollYProgress,
    [0, 0.5],
    [0, -100]
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative h-[180vh] bg-black text-white"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Moving Car Background */}
        <motion.div
          style={{
            scale: carScale,
            y: carY,
          }}
          className="absolute inset-0 bg-cover bg-center"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `
                url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=90')
              `,
            }}
          />
        </motion.div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

        {/* Navbar */}
        <nav className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-8 md:px-16">

          <h2 className="text-xl font-bold tracking-[0.35em]">
            VELTRON<span className="text-neutral-500">.</span>
          </h2>

          <div className="hidden items-center gap-10 text-xs tracking-[0.2em] text-neutral-300 md:flex">
            <a href="#home">HOME</a>
            <a href="#collection">COLLECTION</a>
            <a href="#about">ABOUT</a>
          </div>

          <button className="border border-white/40 px-5 py-3 text-[10px] tracking-[0.2em] transition hover:bg-white hover:text-black">
            EXPLORE <ArrowUpRight className="ml-2 inline" size={14} />
          </button>
        </nav>

        {/* Hero Content */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textY,
          }}
          className="absolute left-6 top-1/2 z-10 -translate-y-1/2 md:left-16"
        >
          <p className="mb-6 text-[10px] tracking-[0.5em] text-neutral-400 md:text-xs">
            THE WORLD OF EXCLUSIVE AUTOMOTIVE
          </p>

          <h1 className="text-5xl font-light leading-[1.1] sm:text-7xl md:text-8xl">
            BEYOND
            <br />

            <span className="bg-gradient-to-r from-white via-neutral-400 to-white bg-clip-text font-bold text-transparent">
              ORDINARY.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-7 text-neutral-300">
            Discover the extraordinary world of automotive
            excellence. Where engineering meets emotion
            and performance becomes an art.
          </p>

          <a
            href="#collection"
            className="mt-10 inline-flex items-center gap-5 border border-white/40 px-7 py-4 text-[10px] tracking-[0.25em] transition duration-500 hover:bg-white hover:text-black"
          >
            EXPLORE COLLECTION
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-6 right-6 z-10 flex justify-between md:left-16 md:right-16">

          <p className="text-[9px] tracking-[0.3em] text-neutral-400">
            EST. FOR THOSE WHO DARE
          </p>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-[9px] tracking-[0.3em]">
              SCROLL TO EXPLORE
            </span>

            <ArrowDown size={18} />
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
