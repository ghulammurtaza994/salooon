import { Award, ShieldCheck, Sparkles, Wrench, Wallet, Armchair } from 'lucide-react';
import Reveal from './Reveal';

const BENEFITS = [
  { icon: Award, title: 'Professional stylists', desc: 'Barbers trained across cutting, colour and traditional shaving.' },
  { icon: Sparkles, title: 'Premium products', desc: 'Established grooming brands, never generic substitutes.' },
  { icon: Wrench, title: 'Modern equipment', desc: 'Well-maintained tools serviced and sanitised between every use.' },
  { icon: ShieldCheck, title: 'Hygienic environment', desc: 'Fresh towels and sterilised tools for every single client.' },
  { icon: Armchair, title: 'Relaxing experience', desc: 'A calm, unhurried room built for a proper break in the day.' },
  { icon: Wallet, title: 'Affordable premium service', desc: 'Salon-grade results priced for regular visits, not just occasions.' },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-ink py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-body text-sm text-brass-light">Why the house</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
            The details that make a visit worth repeating.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.08} className="group bg-ink p-8 transition-colors duration-300 hover:bg-panel">
              <b.icon size={26} className="text-brass-light transition-transform duration-300 group-hover:-translate-y-1" />
              <h3 className="mt-5 font-display text-xl font-bold text-bone">{b.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-bonedim">{b.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
