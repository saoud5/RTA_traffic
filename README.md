# Dubai School Zone Traffic Management & Booking System

A modern, government-integrated web application for Dubai-based school zone traffic management and slot booking. Built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Leaflet** for maps.

## Features

- **Phone-only authentication** — OTP-based login (no passwords)
- **Morning & Evening slot booking** — 6:30–9:30 AM and 3:00–5:00 PM
- **AI congestion indicators** — Low (green), Medium (yellow), High (red) per slot
- **School search & interactive map** — Pickup/drop-off points, school zones
- **RTA integration (mock)** — Vehicle plate & driving license verification
- **English / Arabic (RTL)** — Full language support
- **Account management** — Preferred location, bookings, notifications
- **Admin dashboard** — Bookings analytics, slot management concept
- **Help & FAQs** — Support and emergency contacts

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
cd dubai-school-traffic
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to the login page.

### Login (Mock)

- Enter any UAE phone number (e.g. `501234567`)
- OTP: enter any **6-digit code** (e.g. `123456`) — mock accepts all valid-length codes

### Project Structure

```
src/
├── app/           # Next.js App Router pages
│   ├── login/     # OTP login
│   ├── account/   # Profile, RTA verification, bookings
│   ├── help/      # FAQs, support
│   └── admin/     # Admin dashboard
├── components/    # Reusable UI
├── context/       # Language (i18n) context
├── lib/           # Constants, mock schools, mock services
└── store/         # Zustand auth & app state
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **State:** Zustand (persisted)
- **Maps:** Leaflet + react-leaflet (OpenStreetMap)
- **Icons:** Lucide React

## Production Considerations

- Replace mock OTP with real SMS gateway (Twilio, etc.)
- Replace mock RTA APIs with real RTA integration
- Add real map provider (Google Maps / Mapbox) for production traffic layers
- Add backend API for bookings and real-time slot availability
- Add role-based access for admin dashboard

## Design

Dubai RTA / Smart Government aesthetic: gold accents (`#c9a227`), navy secondary, clean typography, high contrast, mobile-first.

---

Dubai Road & Transport Authority • Smart Dubai
