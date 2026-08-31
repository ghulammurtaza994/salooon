import { PHONE_LOCAL } from '../utils/whatsapp';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const SERVICE_LINKS = ['Hair Cut', 'Beard Trim & Styling', 'Facial', 'Hair Spa', 'Manicure + Pedicure'];

export default function Footer() {
  function go(href) {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="relative border-t border-bone/10 bg-ink px-6 pb-8 pt-20 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-bone">
            The Strop <span className="text-brass-light">House</span>
          </p>
          <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-bonedim">
            A men's grooming lounge for haircuts, beard work, skin care and massage —
            unhurried, and done properly.
          </p>
        </div>

        <div>
          <p className="font-body text-sm font-semibold text-bone">Quick Links</p>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <button onClick={() => go(l.href)} className="font-body text-sm text-bonedim hover:text-brass-light">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-body text-sm font-semibold text-bone">Services</p>
          <ul className="mt-4 space-y-2.5">
            {SERVICE_LINKS.map((s) => (
              <li key={s} className="font-body text-sm text-bonedim">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-body text-sm font-semibold text-bone">Contact</p>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-bonedim">
            <li>Gulberg III, Lahore, Punjab</li>
            <li>{PHONE_LOCAL}</li>
            <li>Monday – Sunday, 10:00 AM – 10:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl border-t border-bone/10 pt-6">
        <p className="font-body text-xs text-bonedim">© {new Date().getFullYear()} The Strop House. All rights reserved.</p>
      </div>
    </footer>
  );
}
