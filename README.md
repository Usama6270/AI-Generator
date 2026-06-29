# Fomi AI - AI Content Generation Platform

A premium, modern AI image generation web interface built with Next.js and Tailwind CSS.

## Features

✨ **Clean & Premium Design**: Inspired by Apple's minimal aesthetics and Pinterest's visual focus

🎨 **AI Generator Interface**:
- Text prompt input with suggestion chips
- Style selector (8+ styles available)
- Generate button with smooth animations

🌙 **Dark Mode Support**: Toggle between light and dark themes

🎬 **Smooth Animations**:
- Fade-in effects for generated images
- Loading pulse animation
- Hover effects on cards and buttons

📱 **Responsive Design**: Works perfectly on mobile, tablet, and desktop

🏞️ **Image Gallery**: Clean grid layout for generated content

## Tech Stack

- **Next.js 15** - React framework for production
- **Tailwind CSS 3** - Utility-first CSS framework
- **React 19** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Clone or download the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.js          # Root layout
│   └── page.js            # Main page with generator
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json
```

## Features in Detail

### Hero Section
- Large typography with tight tracking
- Spacious layout
- Gradient CTA button
- Suggestion chips for quick prompts

### Generator Panel (Left)
- Sticky positioning
- Textarea for detailed prompt
- Style dropdown selector
- Generate button with loading state

### Gallery Panel (Right)
- Responsive grid layout (1-2 columns)
- Image cards with hover effects
- Loading placeholders
- Smooth fade-in animations

### Dark Mode
- Toggle button in top-right
- Persistent theme
- Smooth color transitions
- Perfect contrast ratios

## Design Philosophy

- **Minimal & Clean**: Apple-inspired with plenty of white/negative space
- **Visual Focus**: Pinterest-like emphasis on generated images
- **Smooth Interactions**: Subtle animations and hover effects
- **Premium Feel**: Gradient accents, glass effects, and clean typography

## License

MIT
