import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { PHONE_LOCAL, openWhatsAppBooking } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-ink py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="font-body text-sm text-brass-light">Find us</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
              Come in, or reach out first.
            </h2>
          </Reveal>

          <Reveal delay={0.16} className="mt-10 space-y-6">
            <ContactRow icon={MapPin} label="Location">
              Gulberg III, Lahore, Punjab
            </ContactRow>
            <ContactRow icon={Phone} label="Phone / WhatsApp">
              {PHONE_LOCAL}
            </ContactRow>
            <ContactRow icon={Clock} label="Opening hours">
              Monday – Sunday, 10:00 AM – 10:00 PM
            </ContactRow>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openWhatsAppBooking()}
              className="rounded-full bg-brass px-7 py-3.5 font-body text-sm font-semibold text-ink transition-transform hover:scale-105 hover:bg-brass-light"
            >
              WhatsApp Us
            </button>
            <div className="flex items-center gap-3">
              <SocialIcon icon={Instagram} />
              <SocialIcon icon={Facebook} />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-bone/10 bg-panel">
            <div className="p-8 text-center">
              <MapPin className="mx-auto text-brass-light" size={28} />
              <p className="mt-3 font-body text-sm text-bonedim">
                Google Maps location placeholder — connect your salon's map embed here.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brass/10 text-brass-light">
        <Icon size={18} />
      </div>
      <div>
        <p className="font-body text-xs uppercase tracking-wide text-bonedim">{label}</p>
        <p className="mt-0.5 font-body text-base text-bone">{children}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon: Icon }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone transition-colors hover:border-brass-light hover:text-brass-light"
      aria-label="Social link"
    >
      <Icon size={18} />
    </a>
  );
}
