# Savora

A restaurant website with a menu, cart, ordering and reservations. Demo project built with Next.js.

## What it does

- Home page with categories, popular dishes, the story, offers and reviews
- Menu with 30 items and add-to-cart
- Cart that is saved in the browser, with a side drawer and a full cart page
- Checkout form (`/order`) with validation
- Reservation form (`/reservations`)
- Demo admin page (`/admin`) that shows the data from the browser cart

## Built with

Next.js 15 (App Router), TypeScript, Tailwind CSS, Zustand, React Hook Form with Zod, Framer Motion and Recharts. A Supabase client and schema (`supabase/schema.sql`) are included but not connected by default.

## Run it

```cmd
npm install --legacy-peer-deps
npm run build
npm run start
```

## Notes

- Payments are not connected. The checkout is a demo.
- The Next.js 15.0.0 release has a known security advisory. Upgrade to a newer 15.x release before any real use.

## Author

Built by [Uzair Bacha](https://github.com/bachauzair) at [Bemrix Digital](https://bemrixdigital.com/work).
