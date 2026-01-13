# Portfolio Website

A modern, professional portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern UI with dark/light theme support
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Optimized for performance
- 🎯 SEO-friendly
- 🌈 Beautiful gradient effects

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Vercel

### Using GitHub

1. Push your code to a GitHub repository
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and configure the build settings
6. Click "Deploy"

### Manual Deployment

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Education.tsx       # Education section
│   ├── Skills.tsx          # Skills section
│   ├── Experience.tsx      # Experience section
│   ├── Projects.tsx        # Projects section
│   ├── Certifications.tsx  # Certifications section
│   ├── Contact.tsx         # Contact section
│   ├── Navbar.tsx          # Navigation bar
│   └── ThemeToggle.tsx     # Theme toggle
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Customization

1. Update personal information in component files
2. Modify colors in `tailwind.config.ts` and `app/globals.css`
3. Add/remove sections as needed
4. Update metadata in `app/layout.tsx`

## License

MIT
