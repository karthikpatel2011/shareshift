# ShareShift - AI Advertising Platform

A production-ready landing page for ShareShift, a futuristic AI video advertising startup.

## 🧠 Design Philosophy
The design follows a "Dark Futurism" aesthetic, prioritizing:
- **Immersion**: Deep black backgrounds (`#000000`) with high-contrast white accents.
- **Motion**: Every element has an entrance animation or hover state using `framer-motion`.
- **Depth**: Glassmorphism (`backdrop-blur`) and layered glow effects create a 3D feel without heavy WebGL overhead.
- **Typography**: `Outfit` for headings (modern, geometric) and `Inter` for readability.

## 🛠 Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Outfit, Inter)

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** with your browser to see the result.

## 📱 Responsiveness
The application is fully responsive, optimized for:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Ultrawide (1440px+)

## ⚡ Optimization
- Fonts are optimized with `next/font`.
- Animations are GPU-accelerated where possible.
- No heavy assets or blocking scripts.

## 📂 Project Structure
- `src/components`: Reusable UI components.
- `src/components/ui`: Primitive components (Button, etc).
- `src/app`: App Router pages and layouts.
- `src/app/globals.css`: Tailwind v4 theme configuration.
