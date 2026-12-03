
import { motion } from "motion/react";

function Footer() {
  return (
    <footer id="about" className="bg-black text-white">

      {/* Footer Heading */}
      <div className="px-6 pt-24 md:px-16">
        <p className="mb-5 text-[10px] tracking-[0.5em] text-neutral-500">
          THE WORLD OF AUTOMOTIVE EXCELLENCE
        </p>

        <h2 className="text-4xl font-light md:text-6xl">
          BUILT FOR
          <br />
          <span className="metallic-text font-bold">
            THE EXCEPTIONAL.
          </span>
        </h2>
      </div>

      {/* BMW M5 Image */}
      <div className="relative mt-16 overflow-hidden">

        <motion.img
          src="public/images/m5-headlights-sprite.png.gif"
          alt="Black BMW M5 front view"
          initial={{ opacity: 0, scale: 1.08 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="h-[300px] w-full object-cover object-center sm:h-[420px] md:h-[550px]"
        />

        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

        <div className="absolute bottom-10 left-6 md:left-16">
          <p className="text-[10px] tracking-[0.5em] text-neutral-400">
            THE ULTIMATE DRIVING MACHINE
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-widest md:text-5xl">
            BMW M5
          </h3>
        </div>

      </div>

      {/* Footer Navigation */}
      <div className="border-t border-white/10 px-6 py-10 md:px-16">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          <h2 className="text-2xl font-bold tracking-[0.4em]">
            VELTRON<span className="text-neutral-500">.</span>
          </h2>

          <div className="flex gap-8 text-[10px] tracking-[0.2em] text-neutral-400">
            <a href="#home" className="hover:text-white">HOME</a>
            <a href="#collection" className="hover:text-white">COLLECTION</a>
            <a href="#about" className="hover:text-white">ABOUT</a>
          </div>

          <a
            href="#home"
            className="text-sm text-neutral-400 transition hover:-translate-y-1 hover:text-white"
          >
            ↑ BACK TO TOP
          </a>

        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-center text-[9px] tracking-[0.2em] text-neutral-600 sm:flex-row">
          <span>POWER. PRESENCE. PERFORMANCE.</span>
          <span>© 2026 VELTRON. ALL RIGHTS RESERVED.</span>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
