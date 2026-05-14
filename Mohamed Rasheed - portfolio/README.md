# Mohamed Rasheed M – Portfolio

A modern, animated portfolio website built with React + Vite + TypeScript + Framer Motion + Ant Design.

## 🚀 Tech Stack

- **React 18** + **Vite** + **TypeScript**
- **Framer Motion** – All animations
- **Ant Design (antd)** – UI components
- **CSS Variables** – Dark/Light theme system
- **Google Fonts** – Syne + DM Mono

## 📁 Folder Structure

```
portfolio/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx              # Entry point
    ├── App.tsx               # Root component with ANT theme config
    ├── data/
    │   └── resumeData.ts     # All portfolio content (edit here!)
    ├── hooks/
    │   └── useTheme.ts       # Dark/Light theme toggle hook
    ├── components/
    │   ├── Navbar.tsx        # Sticky animated navbar with theme toggle
    │   └── CursorFollower.tsx# Custom cursor glow effect
    ├── pages/
    │   ├── Home.tsx          # Hero section with letter animations
    │   ├── About.tsx         # Skills + education + highlights
    │   ├── Experience.tsx    # Work experience timeline
    │   ├── Projects.tsx      # Project cards with color accents
    │   └── Contact.tsx       # Contact links + footer
    └── styles/
        ├── globals.css       # CSS variables, reset, utility classes
        ├── Navbar.css        # Navbar styles
        ├── Home.css          # Hero section styles
        ├── About.css         # About, skills, experience styles
        ├── Projects.css      # Project card styles
        └── Contact.css       # Contact + footer styles
```

## ⚙️ Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✏️ Customization

All personal data is in `src/data/resumeData.ts` — just update that file to change any content.

## 🎨 Features

- ✅ Dark / Light mode toggle with smooth transitions
- ✅ Framer Motion animations on every section
- ✅ Letter-by-letter hero name animation
- ✅ Scroll-triggered reveal animations
- ✅ Custom cursor follower (desktop)
- ✅ Animated glowing orbs background
- ✅ Project cards with per-card accent colors
- ✅ Responsive design (mobile-friendly)
- ✅ Ant Design components + dark/light theme sync
- ✅ Sticky navbar with active section detection
