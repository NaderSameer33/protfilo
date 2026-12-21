<div align="center">

# Nader Sameer — Flutter Developer Portfolio

An interactive, dark-mode **3D Flutter Developer Portfolio** built with **React, TypeScript, Vite, Three.js (WebGL), GSAP, Framer Motion, and Lenis**.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=fff)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=000)](https://gsap.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?style=for-the-badge&logo=framer&logoColor=fff)](https://www.framer.com/motion/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-111827?style=for-the-badge)](https://lenis.darkroom.engineering/)

**[Live Preview](https://nadersameer33.github.io/protfilo/)** · **[GitHub](https://github.com/NaderSameer33)** · **[LinkedIn](https://linkedin.com/in/nader-sameer)** · **[Email](mailto:nadersam33r@gmail.com)**

</div>

---

## Overview

A showcase of cross-platform Flutter applications engineered with **Clean Architecture**, **Bloc / Cubit**, **REST APIs (Dio)**, **Firebase**, **Socket.IO**, and **Google Gemini AI**. The site opens directly into the portfolio with zero blocking preloader and pairs real app screenshots with live WebGL 3D phone mockups.

## Highlights & Animations

- **Frameless Portrait & 3D Skill Logo Orbits (`SkillOrbit.tsx`):** Clean transparent cutout portrait with a subtle cyan rim glow, a giant Flutter emblem in the background, and two tilted rings of brand skill logos (`Flutter`, `Firebase`, `Dart`, `Gemini AI`, `Android`, `iOS`, `Socket.IO`, `Google Maps`, etc.) depth-sorted to orbit *behind* and *in front of* the portrait.
- **Typewriter Hero Identity (`Hero.tsx`):** Letter-by-letter typing and deleting loop cycling between **Nader Sameer** and **Flutter Developer** with a glowing caret, magnetic buttons, and animated glass stat cards.
- **Auto-Switching Horizontal 3D App Gallery (`Projects.tsx` + `Phone3D.tsx`):**
  - Displays **3 real WebGL Three.js iPhones side-by-side** for every project, each loaded with an actual screenshot from that app's folder.
  - Drag to rotate all 3 phones in 3D with spring damping, gentle idle levitation, and colored studio rim lighting matching each app's identity.
  - Cinematic **3D coverflow card transitions** (8.5s auto-switch with top countdown bar, hover-to-pause, Play/Pause toggle, swipe support, category filters, diagonal light sheen, and staggered text reveal).
  - Full-screen **Lightbox Preview Modal** with keyboard navigation (`←`, `→`, `Esc`).
- **Interactive 3D WebGL Skill Sphere (`SkillSphere.tsx` + `Skills.tsx`):**
  - Fibonacci-distributed skill logos orbiting a live **Three.js geodesic wireframe globe** with inertia drag physics.
  - Paired with a live **Skill Inspector Card** detailing how each skill is used and which apps rely on it; clicking any skill pill smoothly rotates the 3D sphere straight to that logo.
- **Scroll-Drawn Experience Timeline (`Experience.tsx`):** Vertical glowing progress line driven by **GSAP ScrollTrigger** covering Growfet, ITI Mansoura, and Mansoura University.
- **Direct WhatsApp Contact Form (`Contact.tsx`):** Submitting the project brief opens a pre-formatted WhatsApp message directly, alongside one-click email copy, GitHub, and LinkedIn links.
- **Performance & Accessibility:** `IntersectionObserver` pauses offscreen WebGL render loops, `vite.config.ts` serves `images/` cleanly as `publicDir` with URL-encoded paths for spaces and Arabic filenames, and `@media (prefers-reduced-motion: reduce)` is respected throughout.

---

## Featured Flutter Applications

| App | Category | Core Tech Stack | Repository |
| :--- | :--- | :--- | :--- |
| **Sala Thimar** | E-Commerce | `Flutter`, `Cubit`, `REST API`, `Hive`, `Google Maps`, `Payments` | [Sala_Thi3ar](https://github.com/NaderSameer33/Sala_Thi3ar) |
| **Euraka LMS** | EdTech | `Flutter`, `Bloc / Cubit`, `Clean Architecture`, `Dio`, `Socket.IO`, `GetIt`, `GoRouter` | [Euraka](https://github.com/NaderSameer33/Euraka) |
| **Etmaen** | AI & Health | `Flutter`, `Cubit`, `Clean Architecture`, `Google Gemini API`, `Firebase`, `Local Notifications` | [Etmaen](https://github.com/NaderSameer33/Etmaen) |
| **Waheed Hassan** | E-Commerce | `Flutter`, `Cubit`, `Clean Architecture`, `Firebase`, `Hive`, `Secure Storage` | [waheed](https://github.com/NaderSameer33/waheed) |
| **AVON Cosmetics** | E-Commerce | `Flutter`, `Dio`, `Google Maps`, `Geolocator`, `Skeletonizer`, `Lottie` | [cosmetics](https://github.com/NaderSameer33/cosmetics) |

---

## Tech Stack

- **Core:** React 19, TypeScript 5, Vite 8
- **3D & WebGL:** Three.js (`ExtrudeGeometry`, `RoomEnvironment`, geodesic wireframe sphere)
- **Motion & Smooth Scroll:** GSAP 3 + ScrollTrigger, `@gsap/react`, Framer Motion, Lenis
- **Icons:** `simple-icons` (official SVG brand marks) + custom inline SVGs
- **Styling:** Hand-crafted dark-mode CSS with glassmorphism, custom properties, and responsive layouts

---

## Project Structure

```text
protfilo/
├── .github/
│   └── workflows/
│       └── deploy.yml         # Automatic GitHub Pages deployment workflow
├── images/                    # Served as Vite publicDir (untouched originals + cutout)
│   ├── me/                    # Portrait (image.png & transparent cutout.png)
│   ├── sala thimar/           # 3 app screenshots
│   ├── Eurak/                 # 3 app screenshots
│   ├── Etmaen/                # 3 app screenshots
│   ├── waheed hassan/         # 3 app screenshots
│   └── avon/                  # 3 app screenshots
├── src/
│   ├── components/
│   │   ├── Background.tsx     # Ambient orbs, grid & noise backdrop
│   │   ├── BrandIcon.tsx      # Luminance-safe brand SVG renderer
│   │   ├── Contact.tsx        # WhatsApp contact form & copy email card
│   │   ├── Cursor.tsx         # Magnetic custom desktop cursor
│   │   ├── Experience.tsx     # Scroll-drawn GSAP timeline
│   │   ├── Hero.tsx           # Typewriter hero & glass stat cards
│   │   ├── Magnetic.tsx       # Spring-pulled magnetic button/link
│   │   ├── Marquee.tsx        # Infinite tech logo marquee
│   │   ├── Navbar.tsx         # Floating glass navbar & scroll progress
│   │   ├── Phone3D.tsx        # 3-phone WebGL Three.js mockup stage
│   │   ├── Projects.tsx       # Auto-switching 3D coverflow gallery & lightbox
│   │   ├── SkillOrbit.tsx     # Depth-sorted skill orbits around cutout portrait
│   │   ├── Skills.tsx         # Skill sphere layout & live inspector panel
│   │   └── SkillSphere.tsx    # Interactive Fibonacci 3D WebGL skill globe
│   ├── lib/
│   │   ├── img.ts             # Safe encodeURI resolver for public images
│   │   └── scroll.ts          # Lenis smooth scroll & scroll-lock helpers
│   ├── App.tsx                # Application composition
│   ├── data.ts                # Profile, projects, skills & experience data
│   ├── main.tsx               # React entry point
│   └── styles.css             # Complete dark-mode theme & animations
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/NaderSameer33/protfilo.git
cd protfilo

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the local development server
npm run dev

# 4. Type-check and build for production
npm run build
```

---

## Deployment

### GitHub Pages (Included Workflow)
1. Push your changes to the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` builds `dist/` and publishes the site automatically.

### Vercel
1. Import `NaderSameer33/protfilo` in [Vercel](https://vercel.com/).
2. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`).
3. Set the install command to `npm install --legacy-peer-deps` and deploy.

---

## Contact

- **Email:** [nadersam33r@gmail.com](mailto:nadersam33r@gmail.com)
- **WhatsApp:** [+20 128 041 0172](https://wa.me/201280410172)
- **LinkedIn:** [linkedin.com/in/nader-sameer](https://linkedin.com/in/nader-sameer)
- **GitHub:** [github.com/NaderSameer33](https://github.com/NaderSameer33)

---

<div align="center">

© 2026 **Nader Sameer** · Mansoura, Egypt

</div>
