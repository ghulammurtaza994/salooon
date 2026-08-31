# The Strop House — Men's Salon Website

A premium, animated one-page website for a men's salon/barbershop. Built with
**React + Vite**, **Tailwind CSS**, and **Framer Motion**, matching the stack
you use for your other websites (React frontend, ready to pair with a
Python/Django backend).

## Running it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

The build output lands in `dist/` — that folder is what you'd deploy to any
static host (Netlify, Vercel, an Nginx server, etc).

## What's inside

- `src/components/` — one file per section (Preloader, Navbar, Hero, About,
  Services, Pricing, Gallery, WhyChooseUs, Appointment, Contact, Footer,
  plus small shared pieces like the scroll-reveal wrapper and back-to-top
  button).
- `src/data/services.js` — every service, price, and package lives here.
  Edit this one file to change prices or add/remove services — the filter
  pills and cards update automatically.
- `src/utils/whatsapp.js` — the single place the salon's phone number lives
  (`0337 6184616`). Every "Book Appointment", "Book Now", and "WhatsApp Us"
  button routes through this file, opening WhatsApp with a pre-filled
  message. Change the number here if it ever changes.

## Booking flow

The appointment form is frontend-only for now, exactly as requested. On
submit it opens WhatsApp with a formatted message containing the client's
name, phone, chosen service, date, time and note.

To connect a real backend later (per your usual Django setup): the submit
handler in `src/components/Appointment.jsx` has a comment marking where to
add a `POST /api/appointments/` call, so you can save bookings to a database
in addition to — or instead of — the WhatsApp handoff.

## Notes

- Gallery and hero photography are Unsplash placeholders — swap the URLs in
  `src/components/Hero.jsx`, `About.jsx`, and `Gallery.jsx` for your own shots
  when you have them.
- The map in the Contact section is a placeholder card — drop in a real
  Google Maps embed `<iframe>` once you have the salon's exact address.
- Colors, fonts, and spacing tokens are defined in `tailwind.config.js` if
  you want to adjust the palette (currently near-black, ivory, and a muted
  brass/gold).
