import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Reveal from './Reveal';

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * to));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, to]);

  return (
    <span ref={ref} className="font-display text-5xl font-extrabold text-bone sm:text-6xl">
      {value}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 9, suffix: '+', label: 'Years of experience' },
  { to: 4200, suffix: '+', label: 'Happy clients' },
  { to: 12, suffix: '', label: 'Professional stylists' },
];

export default function About() {
  return (
    <section id="about" className="relative bg-ink py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1536520002442-39764a41e987?q=80&w=1400&auto=format&fit=crop"
              alt="Warmly lit interior of the grooming lounge with pendant lighting"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden w-48 rounded-2xl border border-bone/10 bg-panel p-5 shadow-2xl sm:block">
            <p className="font-display text-3xl font-bold text-brass-light">Since 2016</p>
            <p className="mt-1 font-body text-xs text-bonedim">Grooming Lahore's men, one chair at a time.</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="font-body text-sm text-brass-light">About the house</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
              Grooming, done with the patience of a craft.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-bonedim">
              The Strop House brings together experienced barbers and stylists, premium
              product lines and a calm, unhurried room. Every visit is built around one
              idea: you should leave looking sharper than you arrived, without ever
              feeling rushed to get there.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-12 grid grid-cols-3 gap-6 border-t border-bone/10 pt-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <Counter to={s.to} suffix={s.suffix} />
                <p className="mt-1 font-body text-xs text-bonedim sm:text-sm">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
