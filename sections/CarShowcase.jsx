
import { motion } from "motion/react";

function CarShowcase({ car, onBack }) {
  if (!car) return null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="h-full w-full object-cover opacity-60"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-7 md:px-16">
        <h2 className="text-2xl font-bold tracking-[0.3em]">
          VELTRON
        </h2>

        <button
          onClick={onBack}
          className="border border-white/40 px-5 py-2 text-xs tracking-[0.2em] transition hover:bg-white hover:text-black"
        >
          ← BACK TO COLLECTION
        </button>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-[75vh] items-center px-6 md:px-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-5 text-xs tracking-[0.5em] text-white/60"
          >
            {car.category}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl font-light uppercase leading-tight tracking-wider md:text-8xl"
          >
            {car.brand}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-3 text-xl tracking-[0.3em] text-white/70 md:text-3xl"
          >
            {car.model}
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 h-[1px] bg-white"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-7 max-w-md text-sm leading-7 text-white/60"
          >
            Discover the perfect harmony of performance,
            precision engineering and automotive excellence.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-10 border border-white px-8 py-4 text-xs tracking-[0.3em] transition hover:bg-white hover:text-black"
          >
            EXPLORE THE MACHINE ↗
          </motion.button>
        </div>
      </div>

      {/* Bottom Label */}
      <div className="absolute bottom-8 left-6 right-6 z-10 flex justify-between text-[10px] tracking-[0.3em] text-white/50 md:left-16 md:right-16">
        <span>THE ART OF AUTOMOTIVE EXCELLENCE</span>
        <span>VELTRON / 001</span>
      </div>
    </motion.section>
  );
}

export default CarShowcase;
