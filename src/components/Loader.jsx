
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const duration = 2200;
    const interval = 25;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100);

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            setLoading(false);
            onComplete?.();
          }, 500);
        }

        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.section
          className="fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8 }}
        >
          {/* Background Glow */}
          <div className="absolute h-[400px] w-[400px] rounded-full bg-white/[0.03] blur-[120px]" />

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative text-center"
          >
            <h1 className="text-3xl font-semibold tracking-[0.55em] sm:text-4xl">
              VELTRON
            </h1>

            <p className="mt-3 text-[9px] tracking-[0.4em] text-neutral-500">
              THE ART OF AUTOMOTIVE EXCELLENCE
            </p>
          </motion.div>

          {/* Loading Ring */}
          <div className="relative mt-16 flex h-24 w-24 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-neutral-800" />

            <motion.div
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-white"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <span className="text-sm font-light tracking-widest">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-12 w-64">
            <div className="h-[2px] overflow-hidden bg-neutral-800">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex justify-between">
              <span className="text-[9px] tracking-[0.25em] text-neutral-500">
                INITIALIZING EXPERIENCE
              </span>

              <span className="text-[9px] tracking-widest text-neutral-400">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          {/* Bottom Text */}
          <p className="absolute bottom-10 text-[9px] tracking-[0.35em] text-neutral-700">
            DRIVEN BY PERFECTION.
          </p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default Loader;
