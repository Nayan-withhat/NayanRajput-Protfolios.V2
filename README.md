# 🎮 NAYAN RAJPUT - Developer Portfolio v2.0

> **Multiplayer Gaming Aesthetic Portfolio** with Custom Cursors, Live Collaborators, and Interactive UI

[![React](https://img.shields.io/badge/React-19.2.4-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.0.1-646cff?style=flat-square&logo=vite)](https://vitejs.dev)
[![Status](https://img.shields.io/badge/Status-Live-00ff41?style=flat-square)](https://nayan-portfolio.vercel.app)

---

## 🌟 Features

### 👻 **Multiplayer Cursor System**
- **4 Ghost Cursors** with unique personalities:
  - 👾 HAXOR_X (Magenta hacker)
  - 💻 dev_girl (Cyan engineer)
  - 🎮 GamerBhai (Orange gamer)
  - 👻 Phantom (Purple shadow)
- Auto-pathing with smooth animations
- Random chat messages appearing above cursors
- Click particle bursts with collision rings
- Hover detection with crosshair effects
- Trail effects following each cursor

### 🎨 **Cursor Customization**
- 6 stunning neon themes:
  - Neon Green (Default)
  - Cyber Blue
  - Hot Pink
  - Purple Storm
  - Orange Fire
  - Cyan Wave
- localStorage persistence
- Real-time preview

### 📊 **Loading Screen**
- Animated progress bar (0-100%)
- Pulsing visual feedback
- Smooth fade-out transition
- Loading states for app initialization

### 👥 **5 ONLINE Panel**
- Real-time user status indicator
- Minimize/expand functionality
- Color-coded user states
- Emoji-based user identification
- Only visible in Hero section
- Smooth animations

### 🎯 **Hero Section Features**
- Glitch text effects
- Typewriter animations
- Atom orbit visual
- Call-to-action buttons
- Statistics showcase
- Smooth scroll indicators

### 🎮 **Gaming Aesthetic**
- Neon color palette (`--neon`, `--neon2`, `--neon3`)
- Glassmorphism UI elements
- Matrix-style canvas background
- Scanline effects
- Pulse animations
- Glow shadows

### 📱 **Fully Responsive**
- Mobile-first design
- Flexible grid layouts
- Adaptive typography
- Touch-friendly interactions

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19.2.4 |
| **Build Tool** | Vite 8.0.1 |
| **Styling** | CSS3 + CSS Variables |
| **Animations** | Custom Keyframes |
| **Canvas** | Native HTML5 Canvas API |
| **Hooks** | Custom React Hooks |
| **Dev Tools** | ESLint, Vite HMR |

---

## 📁 Project Structure

```
src/
├── App.jsx                          # Main app component
├── MultiplayerCursor.jsx            # Custom cursor engine
├── main.jsx                         # Entry point
├── index.css                        # Global styles
│
├── components/
│   ├── common/
│   │   ├── Elements.jsx             # Reusable UI components
│   │   ├── Navigation.jsx           # Navbar & Footer
│   │   ├── LoadingScreen.jsx        # Loading animation
│   │   └── CursorCustomizer.jsx     # Theme selector
│   │
│   └── sections/
│       ├── HeroAbout.jsx            # Hero & About sections
│       ├── SkillsCourses.jsx        # Skills showcase
│       └── ProjectsConnect.jsx      # Projects & CTA
│
├── data/
│   ├── constants.js                 # App data (LINKS, SKILLS, etc.)
│   └── styles.js                    # Global CSS (~3000 lines)
│
├── hooks/
│   └── useHooks.js                  # Custom hooks (useInView, useNavScroll, etc.)
│
└── utils/
    └── canvas.jsx                   # Falling text animation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/Nayan-withhat/NayanRajput-Protfolios.V2.git
cd NayanRajput-Protfolios.V2

# Install dependencies
npm install

# Start dev server
npm run dev
# Open http://localhost:5175
```

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

---

## 🎯 Key Components

### MultiplayerCursor
Canvas-based custom cursor system with:
- Real-time position tracking
- RAF-based animation loop
- Particle effects on click
- Ghost cursor pathfinding
- Dynamic text bubbles

```jsx
<MultiplayerCursor />  // Renders at z-index 99999
```

### LoadingScreen
Progress-based loading animation:
```jsx
<LoadingScreen onComplete={handleLoadingComplete} />
```

### OnlinePanel
Live user status indicator:
- 5 users displayed (customizable)
- Min/max toggle
- Color-coded states
- Hero section only

### CursorCustomizer
Theme selection modal with:
- 6 color themes
- Real-time preview
- localStorage sync

---

## 🎨 Design System

### Color Palette
```css
--neon: #00ff41      /* Primary glow */
--neon2: #00b4d8     /* Secondary */
--neon3: #a855f7     /* Tertiary */
--bg: #030a1c        /* Dark background */
--surface: #0a1824   /* Card surfaces */
--text: #e8f4fd      /* Light text */
--muted: #8894a1     /* Secondary text */
--border: #1a2535    /* Borders */
```

### Typography
- **Display**: `var(--fd)` (Display font - aggressive)
- **Body**: `var(--fm)` (Mono font - clean)

### Animations
- `fadeUp` - Entrance from bottom
- `fadeIn` - Fade entrance
- `glitch1/2` - Text distortion
- `scanLine` - Horizontal scan
- `neonPulse` - Glow pulse
- `float` - Y-axis float
- `onlinePulse` - Status indicator

---

## 📊 Performance

- **Bundle Size**: 235.35 kB (72.13 kB gzipped)
- **Modules**: 28 optimized modules
- **Build Time**: ~300ms
- **LCP**: <2.5s (optimized)
- **FID**: <100ms (responsive)

---

## 🔧 Customization

### Change Ghost Cursors
Edit `src/MultiplayerCursor.jsx`:
```javascript
const GHOSTS = [
  { id: 1, name: "YOUR_NAME", color: "#ff006e", emoji: "🎯" },
  // Add more ghosts...
];
```

### Modify Colors
Edit `src/data/styles.js`:
```css
--neon: #YOUR_COLOR;
--neon2: #YOUR_COLOR2;
```

### Update Content
Edit `src/data/constants.js` for:
- Navigation links
- Skills data
- Project details
- Social links

---

## 📡 Deployment

### Deploy to Vercel (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Visit vercel.com
# 3. Import your GitHub repository
# 4. Click Deploy
```

### Deploy to Netlify
```bash
# Build
npm run build

# Drop 'dist' folder on Netlify
```

### Deploy to GitHub Pages
```bash
npm install -g gh-pages
npm run build
npx gh-pages -d dist
```

---

## 🎮 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

---

## 📝 License

MIT © 2025 Nayan Rajput

---

## 🤝 Contributing

Found a bug? Have an idea? Feel free to:
1. Fork the repo
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📧 Contact

**Email**: [Nayansrajput265@gmail.com](mailto:Nayansrajput265@gmail.com)  
**GitHub**: [@Nayan-withhat](https://github.com/Nayan-withhat)  
**Location**: Surat, Gujarat, India 🇮🇳

---

## 🙏 Credits

- React team for the amazing framework
- Vite for lightning-fast builds
- Canvas API for graphics
- YOU for visiting! 👋

---

**Built with ⚛️ + Love ❤️ | Made for Gamers & Developers**
