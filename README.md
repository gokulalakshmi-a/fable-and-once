# FABLE & ONCE — Design Agency Homepage

A modern, responsive homepage for a fictional design studio, built for the **Next.js Developer Internship Task**.

- **Live demo:** https://fable-and-once.vercel.app
- **Repository:** https://github.com/gokulalakshmi-a/fable-and-once

## Sections

| Section       | What it includes                                                                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hero**      | Agency name, tagline, two call-to-action buttons, animated 3D orbit of project cards around a portrait                                                |
| **Services**  | 4 services in an interactive carousel (arrows, dots, keyboard and swipe), each with image, title, short description and an expandable "Details" panel |
| **Portfolio** | Grid of 4 projects with image, category and title, hover effect and an accessible project-detail modal                                                |
| **Contact**   | Name, email and message fields, inline validation, loading state, success and error messages                                                          |

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack)
- React 19 (functional components and hooks only)
- TypeScript
- Custom CSS with design tokens (CSS variables). Tailwind CSS v4 is installed, but the styling is hand-written CSS.
- `next/image` for image optimization and `next/font` for fonts (Geist, Instrument Serif)

## Getting Started

**Requirements:** Node.js 20 or later and npm.

```bash
# 1. Clone the repository
git clone https://github.com/gokulalakshmi-a/fable-and-once.git
cd fable-and-once

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm start       # run the production build
npm run lint    # lint the code
```

### Optional environment variable

| Variable               | Purpose                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Used for canonical URL, Open Graph and sitemap. On Vercel it is picked up automatically; locally it falls back to `http://localhost:3000`. |

## Project Structure

```
app/
├── api/contact/route.ts     # Contact form endpoint (server-side validation)
├── components/
│   ├── hero.tsx             # Hero section (server component)
│   ├── services.tsx         # Services section + carousel
│   ├── service-card.tsx
│   ├── service-detail.tsx
│   ├── portfolio.tsx        # Portfolio section + modal
│   ├── project-card.tsx
│   ├── contact.tsx          # Contact section
│   ├── navbar.tsx
│   ├── theme-toggle.tsx
│   └── ui/                  # Reusable UI: button-link, modal, form-field, chevron
├── data/                    # Content separated from components (site, hero, services, projects, contact)
├── hooks/                   # use-carousel, use-contact-form, use-theme
├── lib/                     # validation.ts (shared client and server), theme.ts
├── layout.tsx               # Root layout, fonts, SEO metadata, JSON-LD
├── page.tsx                 # Composes the sections
├── robots.ts
├── sitemap.ts
└── globals.css              # Design tokens and styles
public/images/               # Local project images
```

## Features and Implementation Notes

- **Component structure and reusability:** each section is its own component. Shared pieces (`ButtonLink`, `Modal`, `FormField`, `Chevron`) are reusable. Content lives in `data/`, logic in `hooks/`, so components stay small and focused.
- **Responsive:** mobile-first layout with breakpoints for phones, tablets and desktops. The services carousel, portfolio grid and hero scene all adapt to screen size.
- **Dark mode:** toggle in the navbar. The saved theme is applied by a small inline script before first paint, so there is no flash of the wrong theme on reload.
- **SEO:** page title template, description, keywords, Open Graph and Twitter metadata, canonical URL, `robots.txt`, `sitemap.xml` and Organization JSON-LD.
- **Image optimization:** all images use `next/image` with `sizes`, and the hero image is prioritized for faster Largest Contentful Paint.
- **Performance:** server component for the hero, GPU-friendly animations (transform and opacity), no heavy libraries.
- **Contact form:** validation rules live in `lib/validation.ts` and are shared by the browser (instant feedback) and the API route (server-side check). Includes loading, success and error states.
- **Accessibility:** semantic landmarks, labelled form fields with `aria-invalid` and error messages, keyboard-navigable carousel, modal with focus trap, Escape to close and focus return, and `prefers-reduced-motion` support.

## Assumptions

- "FABLE & ONCE" is a fictional studio, and the portfolio projects are **concept projects** created for this assignment.
- Images are free stock photos (Unsplash and Pexels) used for demonstration only.
- Content such as "Trusted by 120+ brands" is placeholder copy.
- The contact API validates the message and returns success, but does **not** send an email yet. The place to connect a service (Resend, Nodemailer, Formspree) is marked with a `TODO` in `app/api/contact/route.ts`.

## Author

Gokula Lakshmi A — [GitHub](https://github.com/gokulalakshmi-a)
