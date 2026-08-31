import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { openWhatsAppBooking } from '../utils/whatsapp';

function MagneticButton({ children, onClick, variant = 'solid' }) {
  const ref = useRef(null);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  }
  function handleLeave() {
    if (ref.current) ref.current.style.transform = 'translate(0,0)';
  }

  const base =
    'rounded-full px-8 py-4 font-body text-sm font-semibold transition-colors duration-300 will-change-transform';
  const styles =
    variant === 'solid'
      ? 'bg-brass text-ink hover:bg-brass-light'
      : 'border border-bone/30 text-bone hover:border-brass-light hover:text-brass-light';

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ transition: 'transform 0.15s ease-out, background-color 0.3s, color 0.3s' }}
      className={`${base} ${styles}`}
    >
      {children}
    </button>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  return (
    <section id="home" ref={sectionRef} className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <img
          src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1800&auto=format&fit=crop"
          alt="Barber finishing a client's hairstyle in a dim, upscale grooming lounge"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div className="absolute inset-0 bg-ink" style={{ opacity: overlayOpacity }} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="grain pointer-events-none absolute inset-0" />

      {/* floating light particles */}
      <div className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-brass-light/70 blur-[1px]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
          />
        ))}
      </div>

      {/* barber pole signature mark */}
      <motion.div
        className="absolute right-6 top-28 hidden h-24 w-8 overflow-hidden rounded-full border border-bone/20 shadow-brass sm:block md:right-10"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <div className="barber-pole h-full w-full" />
      </motion.div>

      <div className="relative z-10 w-full px-6 pb-20 sm:px-10 sm:pb-28 lg:px-16">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mb-5 font-body text-sm text-brass-light"
          >
            Premium grooming & beauty services for men
          </motion.p>

          <h1 className="font-display text-[3.4rem] font-extrabold uppercase leading-[0.88] tracking-tightest2 text-bone text-balance sm:text-8xl lg:text-9xl">
            {['Look Sharp.', 'Feel Confident.'].map((line, i) => (
              <motion.span
                key={line}
                className="block overflow-hidden"
              >
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton onClick={() => openWhatsAppBooking()}>Book Appointment</MagneticButton>
            <MagneticButton
              variant="ghost"
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const PARTICLES = Array.from({ length: 14 }).map((_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 90}%`,
  size: `${2 + (i % 3)}px`,
  duration: 4 + (i % 5),
  delay: (i % 6) * 0.4,
}));
