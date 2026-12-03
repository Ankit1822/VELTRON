
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

function Intro({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const trackRef = useRef(null);

  const handleDrag = (_, info) => {
    const value = Math.min(
      100,
      Math.max(0, (info.offset.x / 220) * 100)
    );

    setProgress(value);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x >= 165) {
      setProgress(100);
      setCompleted(true);

      setTimeout(() => {
        onComplete();
      }, 900);
    } else {
      setProgress(0);
    }
  };

  return (
    <AnimatePresence>
      {!completed && (
        <motion.section
          className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.9 }}
        >
          {/* Brand */}
          <h1 className="absolute top-12 text-2xl font-bold tracking-[0.55em]">
            VELTRON
          </h1>

          {/* Tyre */}
          <motion.div
            className="relative mb-8"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{ duration: 1.2 }}
          >
            <motion.img
              src="public\images\veltron-wheel.png"
              alt="Veltron luxury Lamborghini wheel"
              draggable="false"
              className="h-[300px] w-[300px] select-none object-contain sm:h-[400px] sm:w-[400px]"
              animate={{
                rotate: progress * 3.6,
              }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>

          {/* Heading */}
          <div className="text-center">
            <h2 className="text-2xl font-light tracking-[0.2em] sm:text-4xl">
              BEYOND THE MACHINE
            </h2>

            <p className="mt-4 text-[10px] tracking-[0.35em] text-neutral-500 sm:text-xs">
              EXPERIENCE LUXURY DIFFERENTLY
            </p>
          </div>

          {/* Drag Slider */}
          <div className="mt-12 flex flex-col items-center gap-5">
            <div
              ref={trackRef}
              className="relative flex h-16 w-[280px] items-center rounded-full border border-neutral-700 bg-neutral-950"
            >
              <div
                className="absolute left-0 h-full rounded-full bg-white/10"
                style={{ width: `${progress}%` }}
              />

              <motion.div
                drag="x"
                dragConstraints={trackRef}
                dragElastic={0}
                dragMomentum={false}
                onDrag={handleDrag}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 1.1 }}
                className="absolute left-1 z-10 flex h-12 w-12 cursor-grab items-center justify-center rounded-full bg-white text-black active:cursor-grabbing"
              >
                <span className="text-xl">➜</span>
              </motion.div>

              <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[10px] tracking-[0.25em] text-neutral-400">
                DRAG TO ENTER
              </span>
            </div>

            <p className="text-[10px] tracking-[0.3em] text-neutral-600">
              SLIDE TO DISCOVER
            </p>
          </div>

          {/* Footer */}
          <p className="absolute bottom-10 text-center text-[9px] tracking-[0.3em] text-neutral-600">
            THE ART OF AUTOMOTIVE EXCELLENCE
          </p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default Intro;
