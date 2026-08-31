import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-bone/15 bg-panel/90 text-bone backdrop-blur-md transition-colors hover:border-brass-light hover:text-brass-light"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Subtle glow that follows the cursor on desktop pointers only.
export function CursorGlow() {
  const [pos, setPos] = useState(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    function onMove(e) {
      setPos({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!pos) return null;

  return (
    <div
      className="pointer-events-none fixed z-30 hidden h-72 w-72 rounded-full bg-brass/10 blur-3xl lg:block"
      style={{ left: pos.x - 144, top: pos.y - 144, transition: 'left 0.15s ease-out, top 0.15s ease-out' }}
    />
  );
}
