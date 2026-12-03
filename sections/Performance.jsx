
import { motion } from "motion/react";

const performanceData = [
  {
    number: "01",
    title: "POWER",
    value: "1,015",
    unit: "CV",
    description: "Combined hybrid system output",
  },
  {
    number: "02",
    title: "ACCELERATION",
    value: "2.5",
    unit: "SEC",
    description: "Zero to 100 km/h",
  },
  {
    number: "03",
    title: "ENGINE",
    value: "6.5",
    unit: "L V12",
    description: "Naturally aspirated engine",
  },
];

function Performance() {
  return (
    <section
      id="performance"
      className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white md:px-16 md:py-36"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-neutral-700/10 blur-[130px]" />

      {/* Heading */}
      <div className="relative z-10 mb-16">
        <p className="mb-6 text-[10px] tracking-[0.5em] text-neutral-500">
          THE SCIENCE OF PERFORMANCE
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-5xl font-light leading-tight sm:text-7xl md:text-8xl"
        >
          ENGINEERED
          <br />
          <span className="metallic-text font-bold">
            TO DOMINATE.
          </span>
        </motion.h2>

        <p className="mt-7 max-w-lg text-sm leading-7 text-neutral-500">
          Every component has a purpose. Every detail
          has been engineered to deliver an extraordinary
          driving experience.
        </p>
      </div>

      {/* Engine Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative h-[350px] overflow-hidden sm:h-[480px] md:h-[600px]"
      >
        <img
          src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=2000&q=90"
          alt="Luxury automotive engineering"
          loading="lazy"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute bottom-8 left-7 sm:bottom-12 sm:left-12">
          <p className="text-[10px] tracking-[0.4em] text-neutral-400">
            PRECISION IN EVERY DETAIL
          </p>

          <h3 className="mt-4 text-3xl font-light tracking-wider sm:text-5xl">
            POWER MEETS
            <br />
            <span className="font-bold">PERFECTION.</span>
          </h3>
        </div>
      </motion.div>

      {/* Performance Statistics */}
      <div className="mt-16 grid grid-cols-1 border-y border-white/10 sm:grid-cols-3">

        {performanceData.map((item, index) => (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
            className="group border-b border-white/10 px-6 py-10 transition-colors hover:bg-white/[0.025] sm:border-b-0 sm:border-r sm:px-8 md:py-14 last:border-r-0"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.3em] text-neutral-600">
                {item.number}
              </span>

              <span className="h-px w-10 bg-neutral-700 transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
            </div>

            <p className="mt-10 text-[10px] tracking-[0.4em] text-neutral-500">
              {item.title}
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <h3 className="text-5xl font-light tracking-tight md:text-6xl">
                {item.value}
              </h3>

              <span className="text-sm tracking-widest text-neutral-500">
                {item.unit}
              </span>
            </div>

            <p className="mt-5 text-xs text-neutral-600">
              {item.description}
            </p>
          </motion.div>
        ))}

      </div>

      {/* Closing Statement */}
      <div className="mt-24 text-center">
        <p className="text-[9px] tracking-[0.5em] text-neutral-600">
          PERFORMANCE IS NOT AN OPTION
        </p>

        <h3 className="mt-6 text-3xl font-light tracking-wide sm:text-5xl">
          IT'S A <span className="metallic-text font-bold">STANDARD.</span>
        </h3>
      </div>

    </section>
  );
}

export default Performance;
