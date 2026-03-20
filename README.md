# ICETAISES 2026 — Premium Conference Website

**International Conference on Emerging Technologies, Artificial Intelligence, and Smart Engineering Systems**

> Vite + React + Tailwind CSS · Premium UI · August 2026

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:5173
```

## 🏗 Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
conf-premium/
├── index.html
├── vite.config.js
├── tailwind.config.js    Custom colors, fonts, shadows, animations
├── postcss.config.js
├── package.json
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css          Global styles, custom components, utilities
    └── components/
        ├── Icon.jsx            Inline SVG icon library
        ├── SectionHeader.jsx   Teal-dot section headings with gradient divider
        ├── Navbar.jsx          Transparent→solid sticky nav, IntersectionObserver active links
        ├── Hero.jsx            Full-screen Unsplash image hero, cinematic overlay
        ├── About.jsx           SIARE + Conference vision + Objectives (with images)
        ├── Tracks.jsx          6 image cards with hover zoom + topic chips
        ├── Submission.jsx      Guidelines + 6-step process + plagiarism + publication
        ├── Registration.jsx    4 pricing tiers + perks + benefits grid
        ├── Dates.jsx           Alternating desktop timeline + image CTA banner
        ├── Committee.jsx       Profile photo cards + two committee grids
        ├── Contact.jsx         City image + info cards + validated form
        ├── Footer.jsx          4-column dark footer + newsletter
        └── BackToTop.jsx       Gradient floating button
```

---

## 🎨 Design System

| Token          | Value                                         |
|----------------|-----------------------------------------------|
| Primary Blue   | `#1e3a8a` / `#2563eb`                         |
| Accent Teal    | `#14b8a6` / `#0d9488`                         |
| Background     | `#F8FAFC`                                     |
| Dark BG        | `#0f172a` → `#1e1b4b`                         |
| Heading font   | Poppins (display)                             |
| Body font      | Inter (sans)                                  |
| Card shadow    | `0 4px 24px rgba(15,23,42,0.08)`              |
| Hover shadow   | `0 12px 40px rgba(15,23,42,0.15)`             |

---

## 🖼 Images Used (Unsplash — royalty-free)

| Location       | Subject                 |
|----------------|-------------------------|
| Hero BG        | Conference audience     |
| About SIARE    | International conference|
| About Conf     | Research laboratory     |
| Track cards    | Domain-specific photos  |
| Dates banner   | Conference hall         |
| Committee      | Leadership portraits    |
| Contact        | New Delhi cityscape     |

---

## ✨ Premium Features

- **Transparent navbar** — becomes solid + shadow on scroll
- **Full-screen hero** — real photo with cinematic multi-layer overlay
- **Image track cards** — photo background with icon badge, hover zoom
- **Photo committee cards** — real portrait images with gradient overlay
- **City image in contact** — location visual card
- **Image CTA banner** in Dates — conference hall backdrop
- **Custom Tailwind utilities** — `.text-gradient`, `.btn-primary`, `.card`, `.section-tag`
- **IntersectionObserver** — active nav link tracking
- **Validated contact form** — per-field errors + success state
- **Back to top** — gradient floating button with scale animation

---

*Part of the SIARE Global Conference Series*
