<div align="center">

# Creators.app

**Login and booking flows for a creator platform, built from Figma**

### 🔗 [Live demo](https://booking-app-delta-lime.vercel.app/)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)

[Screens](#-screens) · [Features](#-features) · [Quick start](#-quick-start) · [Try the demo](#-try-the-demo) · [Structure](#-project-structure) · [Deploy](#-deploy)

</div>

---

## 📸 Screens

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/sign-in.jpg" alt="Sign in screen" /></td>
    <td width="50%"><img src="docs/screenshots/website.jpg" alt="Website preview and customize screen" /></td>
  </tr>
  <tr>
    <td align="center"><b>Sign in / Sign up</b></td>
    <td align="center"><b>Your website: live preview</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/bookings.jpg" alt="Bookings dashboard" /></td>
    <td><img src="docs/screenshots/availability.jpg" alt="Availability editor" /></td>
  </tr>
  <tr>
    <td align="center"><b>Bookings dashboard</b></td>
    <td align="center"><b>Availability &amp; pricing</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/call-alert.jpg" alt="Upcoming call notification" /></td>
    <td><img src="docs/screenshots/call-lobby.jpg" alt="Call lobby overlay" /></td>
  </tr>
  <tr>
    <td align="center"><b>Call notification</b></td>
    <td align="center"><b>Call lobby</b></td>
  </tr>
</table>

## ✨ Features

| Area | What you can do |
| --- | --- |
| 🔐 **Login** | Email or mobile sign in, password, OTP, password recovery screens |
| 👤 **Onboarding** | Profile details, photo upload and crop, username suggestions |
| 🎨 **Website** | Live preview of the creator site with colour and font choices |
| 📞 **Calls** | Accept or decline requests, undo, view details, cancel all upcoming calls |
| 🔔 **Live call** | Notification on dashboard pages, lobby, waiting room, in-call timer |
| 🗓️ **Availability** | Weekly hours, copy to other days, unavailable days, unsaved-changes guard |
| 📱 **Responsive** | Phone, tablet and desktop layouts |

## 🧭 User flow

```mermaid
flowchart LR
    A([Landing]) --> B[Sign in]
    B -->|new email| C[Create password]
    B -->|mobile number| D[Verify OTP]
    B -->|existing email| E[Enter password]
    C --> F[Profile + photo]
    D --> F
    F --> G[Your website]
    G --> H[[Bookings]]
    H <--> I[[Availability]]
```

### Live call

```mermaid
flowchart LR
    A[Call scheduled] --> B[Notification] --> C[Lobby<br/>camera and mic check] --> D[Waiting room] --> E[In call] --> F([Ended])
```

## 🚀 Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Run Prettier |

## 🎮 Try the demo

There is **no backend**. All data is mock data.

**Fastest way in:** sign up with any new email → create a password → complete the profile → **Go to bookings**.

| Input | Rule |
| --- | --- |
| Email | `aanya@example.com` is the existing account; any other valid email is new |
| New password | 8+ characters with a letter, a number and a symbol |
| Mobile | Any 10-digit number |
| OTP | Any 6 digits except `000000` |
| Username | `aanya` is taken, so suggestions appear |
| Photo | PNG or JPG under 5 MB |

The demo call starts **2 minutes** after you open the dashboard. Refresh the page to run it again.

> [!NOTE]
> **Known limitations**
> - Signing in with the existing account's password does not save a session yet, so it returns to the sign-in page. Use the sign-up path above.
> - The other side of a call is simulated; a real call needs a server and WebRTC.

## 🗺️ Routes

| Route | Page | Login needed |
| --- | --- | :---: |
| `/` | Landing page | |
| `/signin` | Sign in or sign up | |
| `/signin/password` | Existing account password | |
| `/signin/create-password` | New account password | |
| `/signin/verify` | OTP verification | |
| `/signin/reset-password` · `/signin/check-inbox` | Password recovery | |
| `/onboarding/profile` | Profile and photo | |
| `/onboarding/website` | Website preview | |
| `/bookings` | Calls dashboard | ✅ |
| `/bookings/availability` | Availability and pricing | ✅ |

Add `?state=` to open a specific design state, for example `/bookings?state=details` or
`/signin?state=error`. The full list is in [`screensIndex.ts`](src/features/screens/screensIndex.ts).

## 📁 Project structure

```
src/
├── app/            router.tsx: every route in one place
├── config/         paths.ts: route constants
├── components/
│   ├── ui/         Button, TextField, CheckBox, Modal, Avatar
│   └── layout/     DashboardLayout, Sidebar, FloatingBookingLink
├── hooks/          shared hooks
├── features/       one folder per product area
│   ├── auth/           pages, components, login state
│   ├── onboarding/     pages, components, data
│   ├── calls/          pages, components, store, data, utils
│   ├── availability/   pages, components, data, utils
│   ├── landing/
│   └── screens/        design-state index (not routed)
└── assets/
```

| Folder | Holds |
| --- | --- |
| `pages/` | Route entry points |
| `components/` | UI pieces |
| `store/` | State logic |
| `data/` | Mock data and screen states |
| `utils/` | Pure functions |

Imports across folders use `@/`; imports inside a folder use `./`.

## 🎯 Design fidelity

- Sizes, spacing, radii, colours, shadows and type come from values in the Figma file.
- Fonts match Figma (Geist, Inter, Manrope), self-hosted through Fontsource.
- Icons are Phosphor, the library used in the design. Brand logos are exported from Figma.
- The website preview renders at 1440 px and scales by 0.5493, the same as the Figma mock.
- Where Figma frames disagree, each `?state=` link follows its own frame.

## ☁️ Deploy

A static single-page app. [`vercel.json`](vercel.json) rewrites every path to `index.html`, so
deep links work: import the repository, keep the **Vite** preset and deploy.
