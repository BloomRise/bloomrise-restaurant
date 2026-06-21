# Bloomrise Restaurant 🌿

A modern, aesthetic restaurant landing page built with **React + Vite + Tailwind CSS**.
Portfolio project for Bloomrise.

## Features

- **Hero** with seasonal garden-to-table branding
- **Menu** with tabbed categories and prices
- **Gallery** with hover-zoom image grid
- **Reservations** form that sends a pre-filled WhatsApp booking message
- **Contact** info cards + embedded map
- **WhatsApp CTA** throughout, plus a floating chat button

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Customise

Open `src/App.jsx` and edit the config block near the top:

- `WHATSAPP_NUMBER` — your WhatsApp number in international format, no `+` (e.g. `919876543210`)
- `MENU` — categories, dish names, descriptions, prices
- `GALLERY` — Unsplash photo IDs (or swap `SafeImg` for your own images)

Also update the address, phone, and email in the **Contact** and **Reservations** sections.

## Tech stack

- React 18
- Vite 5
- Tailwind CSS 3
- lucide-react (icons)
