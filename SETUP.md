# Elgin Restaurant Clone - Setup Instructions

## Quick Start

Follow these steps to get the Elgin Restaurant clone running locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to: http://localhost:3000

## What You'll See

The clone includes all major pages from the original site:

- **Home Page** (`/`) - Hero section, welcome text, featured content
- **Menu Page** (`/menu`) - Food and wine menus with tab navigation
- **About Page** (`/about`) - Restaurant story and philosophy
- **Events Page** (`/events`) - Upcoming events and news
- **Contact Page** (`/contact`) - Contact form and business information
- **Press Page** (`/press`) - Awards and media recognition
- **Functions Page** (`/functions`) - Private dining information
- **Gift Cards Page** (`/gift-cards`) - Gift card options

## Key Features Demonstrated

### ✅ Architecture Patterns
- **Component Hierarchy**: Clean separation of layout, pages, and reusable components
- **State Management**: React hooks for form handling and tab navigation
- **Routing**: Next.js App Router with proper page structure
- **Styling System**: Tailwind CSS with custom design tokens

### ✅ Interactive Elements
- **Tab Navigation**: Food/Wine menu switching with proper ARIA labels
- **Contact Form**: Full validation with React Hook Form + Yup
- **Mobile Menu**: Responsive hamburger navigation
- **Hover Effects**: Smooth transitions throughout

### ✅ Technical Implementation
- **TypeScript**: Full type safety with custom interfaces
- **SEO Optimization**: Meta tags, Open Graph, structured data
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML
- **Performance**: Image optimization, code splitting, efficient rendering

## File Structure Overview

```
src/
├── app/           # Next.js pages (App Router)
├── components/    # Reusable UI components
├── data/          # Sample content and menu data
├── types/         # TypeScript type definitions
└── styles/        # Global CSS and Tailwind config
```

## Testing the Clone

### Navigation
- Click through all menu items in the header
- Test mobile menu (resize browser or use dev tools)
- Verify external links open in new tabs

### Menu Page
- Switch between Food and Wine tabs
- Scroll through menu categories
- Check responsive layout on mobile

### Contact Form
- Try submitting empty form (see validation)
- Fill out form and submit (simulated success)
- Test different field combinations

### Responsive Design
- Resize browser window
- Test on mobile device/emulator
- Check all breakpoints (mobile, tablet, desktop)

## Customization Examples

### Adding a New Menu Item
Edit `src/data/menu.ts`:
```typescript
{
  id: 'new-dish',
  category: 'small-plates',
  name: 'Your New Dish',
  description: 'Delicious description',
  price: 120,
  dietary: ['v'] // optional
}
```

### Adding a New Event
Edit `src/data/events.ts`:
```typescript
{
  id: 'new-event',
  slug: 'your-event-slug',
  title: 'Your Event Title',
  date: 'Event Date',
  description: 'Event description',
  image: 'image-url'
}
```

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    green: '#your-color',
    black: '#your-color',
  }
}
```

## Production Build

To create a production build:

```bash
npm run build
npm run start
```

## Deployment

This project is ready for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any hosting platform that supports Node.js**

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **VT323 Font** - Retro monospace pixel font from Google Fonts
- **React Hook Form** - Form handling and validation
- **Lucide React** - Modern icon library
- **Yup** - Schema validation

## Notes

- All images are placeholders from Unsplash
- Forms are simulated (no backend integration)
- This is a frontend-only implementation
- Designed for educational/portfolio purposes

## Need Help?

Check the main README.md for detailed technical documentation and architecture overview.