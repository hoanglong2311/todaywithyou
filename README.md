# Elgin Restaurant Clone

A faithful clone of the [Elgin Restaurant & Wine Bar](https://www.elginsgn.com/) website built with modern web technologies. This project recreates the complete user experience and technical architecture of the original site.

## 🏗️ Architecture Overview

This clone implements the exact same technical patterns identified from the original site:

### **Navigation Structure**
- Header with logo, main navigation, and reservation CTA
- Mobile-responsive hamburger menu
- Sticky navigation with smooth transitions
- External reservation system integration

### **Component Hierarchy**
```
Layout
├── Header (Logo + Navigation + Reservation Button)
├── Main Content (Page-specific)
└── Footer (Contact Info + Social Links + Copyright)
```

### **Page Structure**
- **Home**: Hero section, welcome text, featured sections, events preview
- **Menu**: Tabbed interface (Food/Wine) with categorized listings
- **About**: Brand story, team philosophy, Instagram gallery
- **Events**: Grid layout of event cards with read-more functionality
- **Contact**: Contact form, business info, location details
- **Press**: Awards and media recognition
- **Functions**: Private dining and catering information
- **Gift Cards**: Purchase options and terms

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Yup validation
- **Icons**: Lucide React
- **Images**: Next.js Image optimization
- **State Management**: React hooks (useState, useForm)

## 🎨 Design System

### **Colors**
```css
Primary Green: #2d5a27
Primary Black: #000000
Text Gray: #666666
```

### **Typography**
- **Brand Logo**: VT323 (monospace, retro pixel font)
- **Body Text**: VT323 (monospace, retro pixel font)
- **Headings**: VT323 with proper hierarchy and sizing

### **Component Patterns**
- **Buttons**: Primary (green) and outline (black border) variants
- **Cards**: Shadow effects with hover interactions
- **Forms**: Consistent styling with validation states
- **Navigation**: Uppercase text with letter spacing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd elgin-restaurant-clone
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── menu/page.tsx      # Menu page
│   ├── events/page.tsx    # Events listing
│   ├── contact/page.tsx   # Contact page
│   ├── press/page.tsx     # Press & awards
│   ├── functions/page.tsx # Private functions
│   └── gift-cards/page.tsx # Gift cards
├── components/             # Reusable components
│   ├── Header.tsx         # Main navigation
│   ├── Footer.tsx         # Site footer
│   ├── Layout.tsx         # Page wrapper
│   ├── MenuTabs.tsx       # Food/Wine tab interface
│   ├── EventCard.tsx      # Event preview cards
│   └── ContactForm.tsx    # Contact form with validation
├── data/                  # Static data and content
│   ├── navigation.ts      # Menu items and links
│   ├── menu.ts           # Food and wine menu data
│   └── events.ts         # Events and news data
├── types/                 # TypeScript type definitions
│   └── index.ts          # Shared interfaces
└── styles/               # Global styles
    └── globals.css       # Tailwind + custom CSS
```

## 🎯 Features Implemented

### **Core Functionality**
- ✅ Responsive navigation with mobile menu
- ✅ Tabbed menu interface (Food/Wine)
- ✅ Contact form with validation
- ✅ Event listings with card layout
- ✅ SEO-optimized pages with metadata
- ✅ Accessibility features (ARIA labels, keyboard navigation)

### **Interactive Elements**
- ✅ Tab switching for menu categories
- ✅ Form validation with error states
- ✅ Hover effects and transitions
- ✅ Mobile-responsive design
- ✅ External link handling (reservations, social media)

### **Content Management**
- ✅ Structured data for menu items
- ✅ Event management system
- ✅ Press/awards content
- ✅ Contact information consistency

## 🔧 Customization

### **Adding New Menu Items**
Edit `src/data/menu.ts`:
```typescript
export const foodMenu: MenuItem[] = [
  {
    id: 'new-item',
    category: 'small-plates',
    name: 'New Dish',
    description: 'Dish description',
    price: 150,
    dietary: ['v'] // optional
  }
]
```

### **Adding New Events**
Edit `src/data/events.ts`:
```typescript
export const events: Event[] = [
  {
    id: 'new-event',
    slug: 'new-event-slug',
    title: 'Event Title',
    date: 'Date String',
    description: 'Event description',
    image: 'image-url'
  }
]
```

### **Styling Updates**
- Colors: Update `tailwind.config.js` and CSS custom properties
- Typography: Modify font imports in `globals.css`
- Component styles: Edit individual component files

## 📱 Responsive Design

The site is fully responsive with breakpoints for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

Key responsive features:
- Collapsible navigation menu
- Flexible grid layouts
- Optimized typography scaling
- Touch-friendly interactive elements

## 🎨 Brand Consistency

This clone maintains pixel-perfect consistency with the original:
- Exact color palette matching
- Typography hierarchy replication
- Component spacing and sizing
- Interactive behavior patterns
- Content structure and organization

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
npm install -g vercel
vercel --prod
```

### **Netlify**
```bash
npm run build
# Upload dist folder to Netlify
```

### **Traditional Hosting**
```bash
npm run build
npm run start
```

## 🔍 SEO Features

- ✅ Semantic HTML structure
- ✅ Meta descriptions and titles
- ✅ Open Graph tags
- ✅ Twitter Card support
- ✅ Structured data potential
- ✅ Fast loading times
- ✅ Mobile-first design

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is for educational/portfolio purposes only. All content and branding belong to the original Elgin Restaurant.

## 🙏 Acknowledgments

- Original design by [Elgin Restaurant & Wine Bar](https://www.elginsgn.com/)
- Website development by Thomas (as credited on original site)
- Images from Unsplash for demonstration purposes

---

**Note**: This is a clone project created for educational purposes. All content, branding, and intellectual property belong to the original Elgin Restaurant. This implementation demonstrates technical architecture analysis and modern web development practices.