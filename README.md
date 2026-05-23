# Crystal Paradigm

A premium, animated, production-ready frontend website for Crystal Paradigm — an AI + materials science research organization.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis Smooth Scroll
- Lucide React Icons

## Features

- 7 fully responsive pages (Home, Research, Projects, Publications, Team, About, Contact)
- Premium animations with Framer Motion
- Lenis smooth scrolling
- Glass morphism cards
- Scroll-triggered reveals
- Count-up number animations
- Filterable tabs on Research, Projects, Publications, and Team pages
- Working contact form with validation
- Newsletter subscription form
- Mobile-first responsive design
- Reduced motion support

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
  app/              # Next.js app router pages
  components/       # React components
    layout/         # Navbar, Footer, SmoothScrollProvider
    ui/             # Reusable UI components
    home/           # Home page sections
    research/       # Research page sections
    projects/       # Projects page sections
    publications/   # Publications page sections
    team/           # Team page sections
    about/          # About page sections
    contact/        # Contact page sections
  data/             # Data files for content
  lib/              # Utilities and animations
public/
  images/           # Image assets
```

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1280px
- Large Desktop: > 1280px

All components are fully responsive across all breakpoints with appropriate layout adjustments, typography scaling, and touch-friendly interactions.
