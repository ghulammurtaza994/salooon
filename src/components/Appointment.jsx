import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';
import { buildWhatsAppLink } from '../utils/whatsapp';
import Reveal from './Reveal';

const initialForm = { name: '', phone: '', service: '', date: '', time: '', message: '' };

// Builds a readable WhatsApp message from the form fields.
function formatMessage(form) {
  const lines = [
    'Hello, I would like to book an appointment at your salon.',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.service && `Service: ${form.service}`,
    form.date && `Preferred date: ${form.date}`,
    form.time && `Preferred time: ${form.time}`,
    form.message && `Note: ${form.message}`,
  ].filter(Boolean);
  return lines.join('\n');
}

export default function Appointment() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // NOTE for future backend integration:
    // Once a Django API is available, POST `form` to something like
    // POST /api/appointments/  { name, phone, service, date, time, message }
    // and keep the WhatsApp handoff below as the confirmation step.

    setSubmitted(true);
    window.open(buildWhatsAppLink(formatMessage(form)), '_blank', 'noopener,noreferrer');
    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
    }, 3200);
  }

  return (
    <section id="appointment" className="relative bg-panel py-28 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="font-body text-sm text-brass-light">Reserve your chair</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] text-bone sm:text-5xl">
            Book your appointment.
          </h2>
          <p className="mx-auto mt-4 max-w-md font-body text-sm text-bonedim">
            Fill in your details and we'll open WhatsApp with everything pre-filled, ready to send.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Full Name">
              <input
                required
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                type="text"
                placeholder="Your name"
                className={inputClass}
              />
            </Field>

            <Field label="Phone Number">
              <input
                required
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                type="tel"
                placeholder="03XX XXXXXXX"
                className={inputClass}
              />
            </Field>

            <Field label="Select Service">
              <select value={form.service} onChange={(e) => update('service', e.target.value)} className={inputClass}>
                <option value="">Choose a service</option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-5">
              <Field label="Preferred Date">
                <input
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                  type="date"
                  className={inputClass}
                />
              </Field>
              <Field label="Preferred Time">
                <input
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                  type="time"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Message" full>
              <textarea
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                rows={4}
                placeholder="Anything we should know before your visit?"
                className={inputClass}
              />
            </Field>

            <button
              type="submit"
              className="col-span-full mt-2 rounded-full bg-brass px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-ink transition-transform hover:scale-[1.02] hover:bg-brass-light"
            >
              Book Appointment
            </button>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="col-span-full flex items-center justify-center gap-2 rounded-xl bg-brass/10 px-4 py-3 font-body text-sm text-brass-light"
                >
                  <CheckCircle2 size={18} />
                  Opening WhatsApp with your booking details…
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const inputClass =
  'w-full rounded-xl border border-bone/15 bg-ink/60 px-4 py-3.5 font-body text-sm text-bone placeholder:text-bonedim/60 outline-none transition-colors focus:border-brass-light';

function Field({ label, children, full }) {
  return (
    <label className={`block font-body text-xs text-bonedim ${full ? 'col-span-full' : ''}`}>
      <span className="mb-2 block uppercase tracking-wide">{label}</span>
      {children}
    </label>
  );
}
