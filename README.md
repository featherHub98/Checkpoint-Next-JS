# Portfolio - Graba Mohamed Ilyess

A professional Next.js 15 portfolio website for a Full-Stack Developer.

## Quick Start

### 1. Extract the ZIP file

### 2. Install dependencies
```bash
npm install
# or
bun install
```

### 3. Run the development server
```bash
npm run dev
# or
bun run dev
```

### 4. Open in browser
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main portfolio page
│   │   ├── layout.tsx        # App layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── Navigation.tsx    # Nav bar with theme toggle
│   │   ├── Hero.tsx          # Hero section
│   │   ├── About.tsx         # Skills & profile
│   │   ├── Projects.tsx      # Project showcase
│   │   ├── Experience.tsx    # Work experience
│   │   ├── Education.tsx     # Education section
│   │   ├── Contact.tsx       # Contact form
│   │   └── ui/               # UI components (shadcn/ui)
│   ├── lib/
│   │   └── utils.ts          # Utility functions
│   └── hooks/
│       ├── use-mobile.ts     # Mobile detection hook
│       └── use-toast.ts      # Toast notifications hook
├── public/
│   ├── avatar.png            # Profile image
│   └── hero-illustration.png # Hero illustration
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── components.json           # shadcn/ui config
```

## Features

- ✅ Modern dark/light theme toggle
- ✅ Smooth scroll navigation
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Professional animations and hover effects
- ✅ SEO-friendly

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui

## Deploy to Production

### Vercel (Recommended)
```bash
npx vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder to Netlify
```

## Customize

- Update personal info in each component file
- Change colors in `tailwind.config.ts` and `globals.css`
- Replace images in `public/` folder

## License

MIT License - Feel free to use this portfolio template!
