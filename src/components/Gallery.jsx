import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Reveal from './Reveal';

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop', alt: 'Client seated in a classic barber chair', tall: true },
  { src: 'https://images.unsplash.com/photo-1647140655214-e4a2d914971f?q=80&w=1200&auto=format&fit=crop', alt: 'Barber cutting a client\'s hair with scissors' },
  { src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1200&auto=format&fit=crop', alt: 'Straight-razor beard trim in progress', tall: true },
  { src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop', alt: 'Black leather barber chair against a brick wall' },
  { src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop', alt: 'Clippers, scissors and a comb laid out on slate' },
  { src: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=1200&auto=format&fit=crop', alt: 'Close-up of scissors trimming a beard', tall: true },
  { src: 'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?q=80&w=1200&auto=format&fit=crop', alt: 'Stylist finishing a fresh haircut' },
  { src: 'https://images.unsplash.com/photo-1621645582931-d1d3e6564943?q=80&w=1200&auto=format&fit=crop', alt: 'Black and silver barber chair in the lounge' },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="relative bg-panel py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-body text-sm text-brass-light">Inside the house</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
            A look at the room and the work.
          </h2>
        </Reveal>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <button
                onClick={() => setSelected(img)}
                className={`group relative block w-full overflow-hidden rounded-2xl ${img.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected.src}
              alt={selected.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 text-bone hover:border-brass-light hover:text-brass-light"
              aria-label="Close image"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
