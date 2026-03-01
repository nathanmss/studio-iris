## Packages
framer-motion | Page transitions and animations
date-fns | Date formatting and manipulation
recharts | Dashboard financial charts
react-day-picker | Calendar component for booking

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  serif: ["var(--font-serif)"],
}

Colors - We are using a custom color palette defined in index.css (Dusty Rose, Gold, Warm Neutrals).
Images - Using Unsplash placeholders for landing page.
Auth - Uses /api/auth/me for session checks, redirects to /api/login if unauthenticated.
Currency - Backend stores prices in cents (e.g., 1000 = R$ 10,00). Formatting handled in frontend.
