# Creators.app: login & booking flows

A frontend implementation of the **login** and **booking** flows from the
assignment's Figma file, built to match the design as closely as possible.
Every Figma frame (45 in all) is reproduced as a real, interactive state.

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router 7, Phosphor Icons
- **Fonts:** Geist, Inter and Manrope, the same families used in Figma (self-hosted via Fontsource)
- **Screen index:** open **`/screens`** to see every Figma frame (with its node id) linked to
  the live state that reproduces it

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run lint       # ESLint
npm run format     # Prettier
```

The Figma frames are 1440 px wide, and at 1280 px and above the app matches them as drawn. Every
screen is also responsive down to phones (tested at 375, 768, 1024 and 1440 px):

- Below 1280 px, two-column pages (calls, availability, website preview) stack into one column.
- Below 1024 px, the dashboard sidebar becomes a slide-in menu opened from a top bar.
- On phones, modals fit the screen, the copy-hours popover opens as a bottom sheet, and the
  website preview scales down to the available width.

## Routes

| Route | Figma |
| --- | --- |
| `/` | Landing page (lo-fi) |
| `/signin` | 3a Sign in or sign up (email ⇄ mobile number) |
| `/signin/password` | 3b Existing account |
| `/signin/create-password` | 3c New account |
| `/signin/verify` | 3e OTP verification |
| `/signin/reset-password`, `/signin/check-inbox` | 3b Password recovery |
| `/onboarding/profile` | 3f Profile completion, photo upload and crop |
| `/onboarding/website` | 3g Your website (live preview and customize) |
| `/bookings` | Calls: requests, upcoming calls, details panel, decline, join states, notifications |
| `/bookings/availability` | Availability and pricing editor: hours, copy, unavailable days, save, unsaved-changes guards |
| `/screens` | Index of every Figma frame |

Any design state can also be opened directly with a `?state=` parameter; `/screens` lists them all.

## Demo rules (there is no backend)

- `aanya@example.com` is the existing account and leads to the password step. Any other valid
  email creates a new account.
- Existing account: any password with 8 or more characters logs in. A shorter one shows
  "Incorrect password".
- A new password needs 8+ characters with a letter, a number and a symbol.
- Phone sign-in accepts any 10-digit number. The OTP `000000` is rejected; any other 6 digits verify.
- The username `aanya` is taken, so suggestions appear. A photo must be a PNG or JPG under 5 MB.
- Bookings use the design's mock data. Accepting, declining and editing availability change it
  locally.

## Project structure

```
src/
  components/
    auth/        AuthShell (blurred backdrop), AuthCard, step card parts
    dashboard/   Sidebar, DashboardLayout, FloatingBookingLink
    ui/          Button, TextField, Modal, Avatar
  pages/
    auth/        3a–3e and password recovery
    onboarding/  3f profile + crop modal, 3g website preview (+ scaled creator site)
    bookings/    calls/ and availability/
    Screens.tsx  reviewer index
  lib/authFlow.ts   session store shared by the login steps, plus the demo rules
```

## Notes on fidelity

- Sizes, spacing, radii, colours, shadows and typography come from values taken out of the
  Figma file, not from eyeballing screenshots.
- The icons are Phosphor Regular, the library used in the design. Brand logos are the SVGs
  exported from Figma.
- The 3g preview builds the creator site at its native 1440 px width and scales it by 0.5493,
  the same factor as the Figma mock. Picking a colour or font updates the preview.
- Where the Figma frames disagree with each other, each deep link matches its own frame and the
  live flow uses one consistent version. Examples: card offsets between login states, the
  "Availability" vs "Availability & pricing" header, and the older sidebar (no DM Automation /
  Learn & Earn) that C25, C26, C26b, C40 and C40b were drawn with.

## Deploy

This is a static single-page app. `vercel.json` rewrites every path to `index.html`, so deep
links work on Vercel: import the repository, keep the Vite preset, and deploy.
