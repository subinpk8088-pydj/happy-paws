# Happy Paws Grooming — Pet Grooming Website

A small single-page site for a dog and cat grooming studio: Navbar, Hero,
Grooming Menu, Contact (slot request), Footer. Animated with Framer Motion
and fully responsive. Lavender, plum, and peach palette with rounded
Fredoka type and floating paw-print animations.

## Sections
- **Navbar** — sticky, transparent-to-solid on scroll, animated mobile menu
- **Hero** — animated headline, tilted photo frame, floating paw prints
- **Grooming Menu** — Bath & Blow-Dry, Full Haircut, Spa Treatment, Nail &
  Paw Care, with starting prices and a hover lift
- **Contact** — validated request form (owner name, pet name, 10-digit
  phone) with a friendly success state
- **Footer** — branding and copyright

## Setup
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repo
2. vercel.com → New Project → Import the repo (Vite auto-detected)
3. Deploy

## Tech stack
- React 18 + Vite
- Framer Motion
- Tailwind CSS
- lucide-react (icons)

## Customizing
- Colors & fonts: `tailwind.config.js` (lilac/plum/peach/mint tokens)
- Services and prices: the `SERVICES` array in `src/components/Services.jsx`
- Address, hours, phone: `src/components/Contact.jsx`
