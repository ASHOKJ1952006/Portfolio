# Ashok J — Portfolio
> Built with React 18 + Vite + Three.js · Dark gold/navy premium theme

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📁 Project Structure

```
ashok-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx            # Custom magnetic cursor
│   │   ├── Cursor.module.css
│   │   ├── ThreeBackground.jsx   # Three.js 3D particle universe
│   │   ├── Navbar.jsx            # Sticky nav with scroll effect
│   │   ├── Navbar.module.css
│   │   ├── Hero.jsx              # Hero with animated name + rotating badge
│   │   ├── Hero.module.css
│   │   ├── About.jsx             # Photo + bio + tags
│   │   ├── About.module.css
│   │   ├── Skills.jsx            # Infinite marquee skill rows
│   │   ├── Skills.module.css
│   │   ├── Experience.jsx        # Timeline layout
│   │   ├── Experience.module.css
│   │   ├── Projects.jsx          # Hover-reveal project tiles
│   │   ├── Projects.module.css
│   │   ├── Education.jsx         # Education cards
│   │   ├── Education.module.css
│   │   ├── Achievements.jsx      # Hackathon awards grid
│   │   ├── Achievements.module.css
│   │   ├── Certifications.jsx    # Cert cards
│   │   ├── Certifications.module.css
│   │   ├── Contact.jsx           # Contact links + footer
│   │   └── Contact.module.css
│   ├── data/
│   │   └── portfolioData.js      # ✏️  Edit this to update all content
│   ├── hooks/
│   │   ├── useScrollReveal.js    # Intersection Observer reveal
│   │   └── useCounter.js         # Animated number counter
│   ├── App.jsx                   # Root component
│   ├── index.css                 # Global styles + CSS variables
│   └── main.jsx                  # React entry point
├── index.html
├── vite.config.js
└── package.json
```

## 📸 Adding Your Photo

1. Copy your photo into `src/assets/` (e.g. `ashok.jpg`)
2. Open `src/data/portfolioData.js`
3. Change this line:
   ```js
   photo: null,
   ```
   to:
   ```js
   photo: '/src/assets/ashok.jpg',
   ```

## ✏️ Updating Content

All text content lives in **one file**: `src/data/portfolioData.js`

- Personal info, bio, social links → `personal`
- Hero stats → `stats`
- Skills (both marquee rows) → `skills`
- Work experience → `experience`
- Projects → `projects`
- Education → `education`
- Hackathon awards → `achievements`
- Certifications → `certifications`

## 🌐 Deploy to Vercel

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: Connect GitHub repo to vercel.com
# Build command:  npm run build
# Output dir:     dist
```

## 🎨 Changing Colors

Open `src/index.css` and edit the `:root` variables:

```css
:root {
  --gold:  #d4a853;   /* primary gold accent */
  --gold2: #f0c878;   /* lighter gold */
  --blue:  #1a6cf5;   /* particle accent */
  --bg:    #030712;   /* background */
  --dim:   #8a8a9a;   /* muted text */
}
```

## 📦 Dependencies

| Package   | Version | Purpose                    |
|-----------|---------|----------------------------|
| react     | ^18.2   | UI framework               |
| react-dom | ^18.2   | DOM rendering              |
| three     | ^0.160  | 3D particle background     |
| vite      | ^5.0    | Build tool & dev server    |
