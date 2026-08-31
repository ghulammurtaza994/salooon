import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => finish(), 2600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    setLeaving(true);
    setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 700);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          animate={{ clipPath: leaving ? 'circle(0% at 50% 50%)' : 'circle(150% at 50% 50%)' }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          exit={{ opacity: 0 }}
        >
          <div className="grain pointer-events-none absolute inset-0" />

          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.span
              className="mb-3 font-body text-[0.7rem] uppercase tracking-[0.35em] text-brass-light"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Est. Lahore
            </motion.span>

            <motion.h1
              className="font-display text-6xl font-extrabold leading-[0.85] tracking-tightest2 text-bone sm:text-8xl"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              The Strop
              <br />
              House
            </motion.h1>

            <div className="mt-6 h-px w-40 bg-bonedim/30 sm:w-56">
              <div className="razor-line h-px w-full bg-brass" style={{ animationDelay: '1.1s' }} />
            </div>
          </div>

          <button
            onClick={finish}
            className="absolute bottom-8 right-8 font-body text-xs uppercase tracking-[0.2em] text-bonedim transition-colors hover:text-brass-light"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
