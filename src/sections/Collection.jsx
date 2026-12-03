
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import cars from "../data/cars";

function Collection({ onSelect }) {
  return (
    <section
      id="collection"
      className="relative bg-[#050505] px-6 py-28 text-white md:px-16 md:py-36"
    >
      {/* Section Heading */}
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 text-[10px] tracking-[0.5em] text-neutral-500"
          >
            DISCOVER THE EXTRAORDINARY
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-light tracking-tight sm:text-6xl md:text-7xl"
          >
            THE EXCLUSIVE
            <br />
            <span className="bg-gradient-to-r from-white via-neutral-500 to-white bg-clip-text font-bold text-transparent">
              COLLECTION.
            </span>
          </motion.h2>
        </div>

        <p className="max-w-xs text-sm leading-7 text-neutral-500">
          A curated world of exceptional machines.
          Discover automotive masterpieces that
          redefine performance and luxury.
        </p>
      </div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cars.map((car, index) => (
          <motion.article
            key={car.id}
            onClick={() => onSelect(car)}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: (index % 4) * 0.12,
            }}
            className="group relative cursor-pointer overflow-hidden bg-[#111]"
          >
            {/* Image */}
            <div className="relative h-[360px] overflow-hidden">
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Number */}
              <span className="absolute right-5 top-5 text-xs tracking-widest text-white/60">
                0{car.id}
              </span>

              {/* Car Details */}
              <div className="absolute bottom-0 left-0 w-full p-6">
                <p className="mb-3 text-[9px] tracking-[0.3em] text-neutral-400">
                  {car.category}
                </p>

                <h3 className="text-xl font-bold tracking-wider transition-all duration-500 group-hover:text-neutral-300">
                  {car.brand}
                </h3>

                <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                  <span className="text-[10px] tracking-[0.25em] text-neutral-400">
                    {car.model}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Text */}
      <div className="mt-16 border-t border-white/10 pt-8">
        <p className="text-center text-[10px] tracking-[0.4em] text-neutral-500">
          EIGHT ICONIC NAMES. ONE EXTRAORDINARY WORLD.
        </p>
      </div>
    </section>
  );
}

export default Collection;
