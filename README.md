<div align="center">

# 🏠 HostFlow

### Airbnb Property Management Assistant

**A modern, fully responsive SaaS landing page for professional Airbnb property managers.**
Built with pixel-perfect attention to design, smooth interactions, and zero backend.

<br />

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<br />

| 🌐 Live Demo | 📂 GitHub | 🎨 Figma |
|:---:|:---:|:---:|
| [host-flow-airbnb-property-managemen.vercel.app](https://host-flow-airbnb-property-managemen.vercel.app/) | [zahid397/HostFlow](https://github.com/zahid397/HostFlow-Airbnb-Property-Management-Assistant) | [View Design](https://www.figma.com/design/UM1FKXjlkAmDh4q11Yu6AM/OLW-Web-Dev-Hiring-Task) |

</div>

---

<br />

> **📋 OneLittleWeb Web Developer Hiring Task**
> Submitted by **Zahid Hasan** · Deadline: Sunday, 5 April 2026

<br />

## ✅ Task Requirements — All Fulfilled

| Requirement | Status |
|---|---|
| Convert Figma design to fully coded page | ✅ Done |
| Built with Next.js | ✅ Next.js 14 App Router |
| Implementation matches design | ✅ Pixel-faithful |
| Responsive across all devices | ✅ Mobile-first |
| Deployed on Vercel | ✅ Live |
| Public GitHub repository | ✅ Public |

<br />

---

## ✨ Features

### 🧭 Navigation
- Sticky navbar with scroll-aware background transition
- Active section highlighting via `IntersectionObserver`
- Smooth scroll to every section on click
- Mobile hamburger menu with full dropdown

### 🦸 Hero Section
- Full-viewport with subtle CSS grid background
- 4 floating animated brand icon cards (Airbnb, Booking.com, Vrbo, Tripadvisor)
- Staggered fade-in animations on headline, subtext, and buttons
- Floating dot accent decorations

### 🏷️ Trust Bar
- Infinite auto-scrolling marquee with 7 partner logos
- Grayscale by default → full color on hover
- Seamless loop using duplicated array technique

### 🛠️ Services
- 6-card grid with custom SVG icons
- Hover lift effect with red shadow and border tint
- "Read More" pill buttons with fill-on-hover

### 💰 Pricing
- 3-tier plans (Freebie / Professional / Enterprise)
- **Fully working Monthly/Yearly toggle** — prices update instantly
- Highlighted Professional card with scale + red background
- Feature checklist with Check/X icons per plan

### 🔧 Our Tools
- Integration partner grid (PriceLabs, Hostfully, Guesty, Lodgify, and more)
- Colored icon boxes with hover animations

### 💡 Why Choose Us
- 2-column layout with animated checklist
- Interactive visual mockup with:
  - Floating $75/night price widget
  - Brand icon grid
  - **Working calendar widget** with prev/next month navigation

### 🚀 Getting Started
- 3-step process with numbered circles and icons

### ⭐ Client Reviews
- 3-card visible carousel (prev / active / next)
- Clickable side cards to navigate
- Dot indicators + arrow buttons
- 4 reviews with smooth transitions

### ❓ FAQ
- Smooth accordion — only one item open at a time
- Plus → Minus icon transition
- "Still have Questions?" CTA below

### 📬 Contact Form
- Powered by `@formspree/react` official hook
- Full Name, Email, Phone, Message fields
- Loading spinner during submission
- Success state with green checkmark
- Error handling with fallback message
- `mailto:` and `tel:` quick-action pills

### 🦶 Footer
- 4-column layout with navigation groups
- Social icons (Twitter, Facebook, Instagram, GitHub) — open in new tab
- Google rainbow-colored logo

<br />

---

## 🛠️ Tech Stack

```
Next.js 14 — App Router
TypeScript — 98% of codebase
Tailwind CSS — utility-first styling
@formspree/react — contact form (no backend)
lucide-react — icons
Vercel — deployment
```

<br />

---

## 📁 Project Structure

```
app/
├── layout.tsx                 # Root layout + Inter font + metadata
├── page.tsx                   # Main page — all sections assembled
├── globals.css                # Animations, keyframes, scrollbar
└── components/
    ├── Header.tsx             # Sticky navbar + mobile menu
    ├── Hero.tsx               # Hero + floating icons + animations
    ├── TrustedBy.tsx          # Infinite marquee logo strip
    ├── Services.tsx           # 6-card service grid
    ├── Pricing.tsx            # 3-tier pricing + toggle
    ├── OurTools.tsx           # Integration tools grid
    ├── WhyChooseUs.tsx        # Features + visual mockup + calendar
    ├── GettingStarted.tsx     # 3-step onboarding section
    ├── ClientReviews.tsx      # Carousel with dots + arrows
    ├── FAQ.tsx                # Accordion + still have questions
    ├── ContactSection.tsx     # Formspree contact form
    └── Footer.tsx             # 4-column footer + socials
```

<br />

---

## ⚙️ Run Locally

```bash
# Clone the repository
git clone https://github.com/zahid397/HostFlow-Airbnb-Property-Management-Assistant.git
cd HostFlow-Airbnb-Property-Management-Assistant

# Install dependencies
npm install

# Create environment file
echo "NEXT_PUBLIC_FORMSPREE_ID=maqldojp" > .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) ✅

<br />

---

## 🚀 Deployment

Deployed on **Vercel** with automatic GitHub integration.

**Environment variable configured in Vercel:**
```
NEXT_PUBLIC_FORMSPREE_ID = maqldojp
```

<br />

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#E8284C` |
| Primary Hover | `#FF4D6D` |
| Primary Background | `#FFF0F2` |
| Text Main | `#111827` |
| Text Muted | `#6B7280` |
| Font | Inter (Google Fonts) |
| Border Radius | `rounded-xl` / `rounded-2xl` |

**Animations included:**
- `float` — brand icons hover up/down (4s infinite)
- `floatReverse` — offset phase (5s infinite)
- `fadeInUp` — staggered hero entrance
- `marquee` — infinite logo scroll (28s linear)

<br />

---

## 👨‍💻 Author

<div align="center">

**Zahid Hasan**
Web Developer

[![GitHub](https://img.shields.io/badge/GitHub-zahid397-181717?style=flat&logo=github)](https://github.com/zahid397)

</div>

<br />

---

<div align="center">

*Submitted for the **OneLittleWeb Web Developer** role*
*Deadline: Sunday, 5 April 2026*

**Built with ❤️ by Zahid Hasan**

</div>
