import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Wind,
  Droplets,
  Sparkles,
  Leaf,
  FlaskConical,
  AlignJustify,
  Sparkle,
  PaintBucket,
  Smile,
  Droplet,
  CircleDot,
  Hand,
  Footprints,
  Waves,
} from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/services';
import { openWhatsAppBooking } from '../utils/whatsapp';
import Reveal from './Reveal';

const ICON_MAP = {
  Scissors,
  Wind,
  Droplets,
  Sparkles,
  Leaf,
  FlaskConical,
  AlignJustify,
  Sparkle,
  PaintBucket,
  Smile,
  Droplet,
  CircleDot,
  Hand,
  Footprints,
  Waves,
};

export default function Services() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? SERVICES : SERVICES.filter((s) => s.category === active);

  return (
    <section id="services" className="relative bg-panel py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-body text-sm text-brass-light">What we offer</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
            Services built around every part of the routine.
          </h2>
        </Reveal>

        <Reveal delay={0.16} className="mt-10 flex flex-wrap gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`rounded-full border px-5 py-2.5 font-body text-sm transition-colors duration-300 ${
                active === c.key
                  ? 'border-brass bg-brass text-ink'
                  : 'border-bone/15 text-bonedim hover:border-brass-light hover:text-brass-light'
              }`}
            >
              {c.label}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => {
              const Icon = ICON_MAP[service.icon] || Sparkles;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative overflow-hidden rounded-2xl border border-bone/10 bg-ink/60 p-6 transition-colors duration-300 hover:border-brass/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass/10 text-brass-light transition-colors duration-300 group-hover:bg-brass group-hover:text-ink">
                      <Icon size={20} />
                    </div>
                    <span className="font-display text-lg font-bold text-brass-light">{service.price}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-bone">{service.name}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-bonedim">{service.desc}</p>
                  <button
                    onClick={() => openWhatsAppBooking(`Hello, I would like to book ${service.name} at your salon.`)}
                    className="mt-5 font-body text-sm font-semibold text-bone underline decoration-brass/40 decoration-2 underline-offset-4 transition-colors hover:text-brass-light hover:decoration-brass-light"
                  >
                    Book Now
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
