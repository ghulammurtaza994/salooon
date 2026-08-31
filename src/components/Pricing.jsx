import { Check } from 'lucide-react';
import { PACKAGES } from '../data/services';
import { openWhatsAppBooking } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-ink py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-body text-sm text-brass-light">Packages</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
            Three ways to be looked after.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-8 ${
                  pkg.highlighted
                    ? 'border-brass bg-panel shadow-brass lg:-translate-y-4'
                    : 'border-bone/10 bg-panel/60'
                }`}
              >
                {pkg.tag && (
                  <span className="absolute -top-3 left-8 rounded-full bg-brass px-4 py-1 font-body text-xs font-semibold text-ink">
                    {pkg.tag}
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold text-bone">{pkg.name}</h3>
                <p className="mt-2 font-display text-4xl font-extrabold text-brass-light">{pkg.price}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 font-body text-sm text-bonedim">
                      <Check size={16} className="shrink-0 text-brass-light" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => openWhatsAppBooking(`Hello, I would like to book the ${pkg.name} package at your salon.`)}
                  className={`mt-8 w-full rounded-full px-6 py-3.5 font-body text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] ${
                    pkg.highlighted ? 'bg-brass text-ink' : 'border border-bone/20 text-bone hover:border-brass-light'
                  }`}
                >
                  Book This Package
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
