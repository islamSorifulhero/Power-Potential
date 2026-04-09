# Live link: https://power-potential.vercel.app

# PowerPotential — React + Vite + Tailwind CSS

A pixel-perfect, fully responsive fitness landing page with complete authentication flow built for the Front-End Job Interview Task.

![PowerPotential](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure API (copy .env.example to .env)
cp .env.example .env
# Edit VITE_API_BASE to your actual API URL

# 3. Run development server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build
npm run preview  # preview production build
```

---

## 📁 Project Structure

```
powerpotential-vite/
├── public/
│   ├── hero-athletes.png        ✅ Hero section athletes image
│   └── [add your images]        → trainer.png, product images
│
├── src/
│   ├── App.jsx                  → Router (3 routes)
│   ├── main.jsx                 → React entry + Toast provider
│   ├── index.css                → Tailwind + Google Fonts + custom classes
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js   → IntersectionObserver scroll hook
│   │
│   ├── components/
│   │   ├── Navbar.jsx           → Sticky navbar, scroll effect, mobile menu
│   │   ├── Hero.jsx             → Full-height hero, parallax, floating image
│   │   ├── Speciality.jsx       → 5-column feature cards with reveal
│   │   ├── Products.jsx         → 3×2 product grid with hover animations
│   │   ├── Training.jsx         → 2-col layout, trainer slot, feature list
│   │   ├── Clients.jsx          → 3×2 testimonial cards
│   │   ├── Footer.jsx           → Newsletter section + 4-col footer
│   │   ├── OtpModal.jsx         → 6-digit OTP, auto-advance, paste, resend
│   │   └── AuthLayout.jsx       → Shared split-screen auth layout
│   │
│   └── pages/
│       ├── Landing.jsx          → Assembles all landing sections
│       ├── Register.jsx         → Registration form → OTP → Login
│       └── Login.jsx            → Login form → OTP (2FA) → Landing
│
├── tailwind.config.js           → Custom colors, fonts, animations
├── .env.example                 → API base URL template
└── README.md
```

---

## 🔗 API Configuration

Update `.env` with your API base URL:

```env
VITE_API_BASE=https://your-api-domain.com
```

### Expected Endpoints

| Method | Endpoint | Body | Success Response |
|--------|----------|------|-----------------|
| POST | `/auth/register` | `{ firstName, lastName, email, phone, gender, password }` | `{ success: true, otp: "123456" }` |
| POST | `/auth/verify-otp` | `{ email, otp }` | `{ success: true, token: "..." }` |
| POST | `/auth/login` | `{ email, password }` | `{ success: true, token: "...", user: {...} }` |
| POST | `/auth/resend-otp` | `{ email }` | `{ success: true }` |

---

## 🔄 Auth Flow

```
/register
  ↓ Fill form → Validate → POST /auth/register
  ↓ OTP received in API response
  ↓ OTP Modal (6-digit, auto-advance, paste, auto-submit on complete)
  ↓ POST /auth/verify-otp
  ↓ Redirect → /login

/login
  ↓ Fill credentials → POST /auth/login
  ↓ If requireOtp → OTP Modal (2FA)
  ↓ Success overlay animation
  ↓ Redirect → / (Landing page)
```

**Demo Mode:** API unreachable → register OTP = `123456`, login bypasses directly to landing.

---

## 🖼️ Adding Images

| Slot | How to add |
|------|-----------|
| **Hero athletes** | ✅ Already included at `public/hero-athletes.png` |
| **Trainer** | Add `public/trainer.png`, uncomment `<img>` in `Training.jsx` |
| **Products** | Add `public/images/product-N.png`, replace color blocks in `Products.jsx` |

---

## ✨ Features

### Landing Page
- **Navbar** – sticky with blur, scroll effect, active link tracking, mobile hamburger
- **Hero** – full-height, parallax grid, floating athlete image, stats bar, animated entrance
- **Speciality** – 5 icon cards, hover lift, scroll reveal stagger
- **Products** – 3×2 grid, badge labels, Quick Add on hover, star ratings
- **Training** – 2-col layout, check-icon features, floating metric badges
- **Clients** – 3×2 testimonial cards with avatar initials
- **Newsletter** – email capture with loading state and toast
- **Footer** – 4-col layout, social links, smooth scroll links

### Auth Pages
- **Register** – field validation, password strength meter (4 levels), terms checkbox
- **Login** – remember me, forgot password link, demo mode notice
- **OTP Modal** – 6-digit input, auto-advance, Backspace/Arrow navigation, paste support, auto-submit, resend with 30s cooldown
- **Success Overlay** – animated checkmark, progress bar, auto-redirect

### Animations
- Scroll reveal (opacity + translateY) with staggered delays
- Hero image floating loop
- Floating badge pulse
- Button shimmer sweep on hover
- OTP modal scale-in
- Login success ring pop + draw-check SVG animation
- Parallax grid on scroll
- Mobile menu slide-in

---

## 🛠️ Tools & Packages

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 19.x | UI framework |
| `react-dom` | 19.x | DOM renderer |
| `react-router-dom` | 7.x | Client-side routing |
| `react-hot-toast` | 2.x | Toast notifications |
| `vite` | 8.x | Build tool / dev server |
| `tailwindcss` | 3.x | Utility-first CSS |
| `autoprefixer` | 10.x | CSS vendor prefixes |
| `postcss` | 8.x | CSS processor |
| Google Fonts | – | Bebas Neue, Barlow, Barlow Condensed |

---

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `accent` | `#A8FF3E` | Primary green highlight |
| `accent2` | `#7ed321` | Hover state green |
| `bg` | `#0d0d0d` | Main background |
| `bg2` | `#111111` | Section alternate background |
| `card` | `#1a1a1a` | Card backgrounds |
| `muted` | `#888888` | Secondary text |
| `font-display` | Bebas Neue | All headings/titles |
| `font-cond` | Barlow Condensed | Labels, buttons, nav |
| `font-body` | Barlow | Body copy |

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout |
|-----------|-------|--------|
| Mobile | < 480px | Single column, stacked |
| Small | 480px+ | 2-col grids |
| Tablet | 768px+ | Wider spacing |
| Desktop | 1024px+ | Full desktop layout |
| Wide | 1200px max-width | Centered container |
# Power-Potential
