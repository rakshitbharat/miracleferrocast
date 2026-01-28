# Miracle Ferrocast - Next.js Migration Architecture Plan

## Executive Summary

This document outlines the comprehensive architecture for migrating the Miracle Ferrocast website from WordPress to a modern Next.js 14+ application with TypeScript, Tailwind CSS, and Framer Motion animations.

---

## 1. Project Overview

### Company Information
- **Company:** Miracle Ferrocast Pvt. Ltd.
- **Industry:** Foundry/Casting Manufacturing
- **Founded:** 1985
- **Brand Color:** Orange (#e04622)
- **Location:** Ahmedabad, Gujarat, India

### Current Site Structure (WordPress)
The existing site is a WordPress installation using:
- Porto theme
- Elementor page builder
- WooCommerce (unused)
- Various plugins for sliders, contact forms, etc.

---

## 2. Folder Structure

```
my-app/
├── app/                          # Next.js App Router
│   ├── (routes)/                 # Route groups for organization
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # Root layout
│   │   ├── company/
│   │   │   └── page.tsx          # About Us page
│   │   ├── services/
│   │   │   ├── page.tsx          # Services listing
│   │   │   ├── electric-motor-casting/
│   │   │   │   └── page.tsx
│   │   │   ├── end-shield-casting/
│   │   │   │   └── page.tsx
│   │   │   ├── gear-box-casting/
│   │   │   │   └── page.tsx
│   │   │   └── precision-casting/
│   │   │       └── page.tsx
│   │   ├── machines/
│   │   │   └── page.tsx          # Machines showcase
│   │   ├── blog/
│   │   │   ├── page.tsx          # Blog listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Individual blog posts
│   │   └── contact/
│   │       └── page.tsx          # Contact page
│   ├── api/                      # API routes
│   │   └── contact/
│   │       └── route.ts          # Contact form API
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   └── loading.tsx               # Global loading state
│
├── components/                   # React components
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Container.tsx
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   └── SectionTitle.tsx
│   ├── sections/                 # Page section components
│   │   ├── Hero.tsx
│   │   ├── HeroSlider.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ProcessSteps.tsx
│   │   ├── CTASection.tsx
│   │   ├── MachineCard.tsx
│   │   ├── BlogCard.tsx
│   │   ├── ContactForm.tsx
│   │   └── NewsletterForm.tsx
│   └── animations/               # Animation components
│       ├── FadeIn.tsx
│       ├── SlideIn.tsx
│       ├── ScaleIn.tsx
│       ├── StaggerContainer.tsx
│       └── ScrollReveal.tsx
│
├── hooks/                        # Custom React hooks
│   ├── useScrollPosition.ts
│   ├── useInView.ts
│   └── useMediaQuery.ts
│
├── lib/                          # Utility functions
│   ├── utils.ts                  # General utilities
│   ├── constants.ts              # App constants
│   └── animations.ts             # Animation variants
│
├── types/                        # TypeScript interfaces
│   ├── index.ts                  # Main exports
│   ├── service.ts
│   ├── machine.ts
│   ├── blog.ts
│   └── contact.ts
│
├── data/                         # Static data
│   ├── services.ts
│   ├── machines.ts
│   ├── blog-posts.ts
│   └── company.ts
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── logo.png
│   │   ├── hero/
│   │   ├── services/
│   │   ├── machines/
│   │   ├── blog/
│   │   └── team/
│   ├── fonts/
│   └── favicon.ico
│
├── styles/                       # Additional styles
│   └── tailwind.config.ts
│
├── config/                       # Configuration files
│   ├── site.ts                   # Site metadata
│   └── navigation.ts             # Navigation config
│
├── next.config.js
├── tsconfig.json
├── package.json
└── tailwind.config.ts
```

---

## 3. Component Architecture

### Component Hierarchy Diagram

```mermaid
flowchart TB
    subgraph Layout["Layout Layer"]
        Root[Root Layout]
        Header[Header Component]
        Footer[Footer Component]
        Container[Container Component]
    end

    subgraph Pages["Page Layer"]
        Home[Home Page]
        Company[Company Page]
        Services[Services Page]
        ServiceDetail[Service Detail Page]
        Machines[Machines Page]
        Blog[Blog Page]
        BlogPost[Blog Post Page]
        Contact[Contact Page]
    end

    subgraph Sections["Section Components"]
        Hero[Hero Section]
        HeroSlider[Hero Slider]
        ServicesGrid[Services Grid]
        ServiceCard[Service Card]
        ProcessSteps[Process Steps]
        CTASection[CTA Section]
        MachineCard[Machine Card]
        BlogCard[Blog Card]
        ContactForm[Contact Form]
    end

    subgraph UI["UI Components"]
        Button[Button]
        Card[Card]
        Badge[Badge]
        Input[Input]
        Textarea[Textarea]
        SectionTitle[Section Title]
    end

    subgraph Animations["Animation Components"]
        FadeIn[Fade In]
        SlideIn[Slide In]
        ScaleIn[Scale In]
        StaggerContainer[Stagger Container]
        ScrollReveal[Scroll Reveal]
    end

    Root --> Header
    Root --> Footer
    Root --> Container

    Home --> HeroSlider
    Home --> ServicesGrid
    Home --> ProcessSteps
    Home --> CTASection

    Company --> Hero
    Company --> ProcessSteps

    Services --> ServicesGrid
    ServiceDetail --> ServiceCard
    ServiceDetail --> ProcessSteps

    Machines --> MachineCard

    Blog --> BlogCard
    BlogPost --> BlogCard

    Contact --> ContactForm
    Contact --> CTASection

    ServicesGrid --> ServiceCard
    ServiceCard --> Card
    ServiceCard --> Button
    ServiceCard --> FadeIn

    HeroSlider --> FadeIn
    HeroSlider --> SlideIn

    ProcessSteps --> StaggerContainer
    ProcessSteps --> ScrollReveal

    CTASection --> ScaleIn

    MachineCard --> Card
    MachineCard --> Badge
    MachineCard --> ScrollReveal

    BlogCard --> Card
    BlogCard --> FadeIn

    ContactForm --> Input
    ContactForm --> Textarea
    ContactForm --> Button
```

### Component Responsibilities

#### Layout Components
| Component | Responsibility |
|-----------|----------------|
| `Header` | Sticky navigation, mobile menu toggle, logo |
| `Footer` | Site links, newsletter signup, contact info |
| `MobileMenu` | Slide-out mobile navigation |
| `Container` | Consistent max-width and padding wrapper |

#### Section Components
| Component | Responsibility |
|-----------|----------------|
| `Hero` | Static hero with background image/text |
| `HeroSlider` | Animated carousel for home page |
| `ServicesGrid` | Grid layout for service cards |
| `ServiceCard` | Individual service preview card |
| `ProcessSteps` | Visual process/workflow display |
| `CTASection` | Call-to-action banner section |
| `MachineCard` | Machine showcase card with specs |
| `BlogCard` | Blog post preview card |
| `ContactForm` | Form with validation |
| `NewsletterForm` | Email signup form |

#### UI Components
| Component | Props |
|-----------|-------|
| `Button` | variant, size, children, onClick, href |
| `Card` | className, children, hover |
| `Badge` | variant, children |
| `Input` | type, placeholder, value, onChange, error |
| `Textarea` | placeholder, value, onChange, error, rows |
| `SectionTitle` | title, subtitle, align |

---

## 4. TypeScript Interfaces

### Core Types

```typescript
// types/index.ts

// Common
export interface ImageType {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface SEOType {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Company
export interface CompanyInfo {
  name: string;
  founded: number;
  description: string;
  mission: string;
  vision: string;
  milestones: Milestone[];
  stats: CompanyStats;
}

export interface Milestone {
  year: number;
  title: string;
  description: string;
}

export interface CompanyStats {
  yearsOfExperience: number;
  happyClients: number;
  projectsCompleted: number;
  teamMembers: number;
}
```

### Service Types

```typescript
// types/service.ts

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: ImageType;
  gallery?: ImageType[];
  features: string[];
  specifications?: Specification[];
  process?: ProcessStep[];
  applications?: string[];
  meta: SEOType;
}

export interface Specification {
  label: string;
  value: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon?: string;
}
```

### Machine Types

```typescript
// types/machine.ts

export interface Machine {
  id: string;
  name: string;
  category: MachineCategory;
  description: string;
  image: ImageType;
  specifications: MachineSpec[];
  capabilities: string[];
  featured?: boolean;
}

export type MachineCategory = 
  | 'casting' 
  | 'machining' 
  | 'testing' 
  | 'finishing';

export interface MachineSpec {
  label: string;
  value: string;
}
```

### Blog Types

```typescript
// types/blog.ts

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: ImageType;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  tags: string[];
  readTime: number;
  meta: SEOType;
}

export interface Author {
  name: string;
  avatar?: string;
  role?: string;
}
```

### Contact Types

```typescript
// types/contact.ts

export interface ContactInfo {
  phone: string;
  email: string;
  address: Address;
  businessHours: BusinessHours[];
  socialLinks?: SocialLink[];
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  mapUrl?: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
  isOpen: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
```

---

## 5. Route Structure (App Router)

### Route Map

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/(routes)/page.tsx` | Home page with hero slider |
| `/company` | `app/(routes)/company/page.tsx` | About company |
| `/services` | `app/(routes)/services/page.tsx` | Services listing |
| `/services/electric-motor-casting` | `app/(routes)/services/electric-motor-casting/page.tsx` | Service detail |
| `/services/end-shield-casting` | `app/(routes)/services/end-shield-casting/page.tsx` | Service detail |
| `/services/gear-box-casting` | `app/(routes)/services/gear-box-casting/page.tsx` | Service detail |
| `/services/precision-casting` | `app/(routes)/services/precision-casting/page.tsx` | Service detail |
| `/machines` | `app/(routes)/machines/page.tsx` | Machines showcase |
| `/blog` | `app/(routes)/blog/page.tsx` | Blog listing |
| `/blog/[slug]` | `app/(routes)/blog/[slug]/page.tsx` | Blog post (dynamic) |
| `/contact` | `app/(routes)/contact/page.tsx` | Contact page |
| `/api/contact` | `app/api/contact/route.ts` | Contact form API |

### Route Groups

```typescript
// Using route groups for layout organization
app/
├── (marketing)/          # Marketing pages with main layout
│   ├── page.tsx
│   ├── company/
│   ├── services/
│   ├── machines/
│   ├── blog/
│   └── contact/
├── layout.tsx            # Root layout
└── globals.css
```

---

## 6. Animation Strategy

### Animation Philosophy
- **Subtle, purposeful animations** that enhance UX without distraction
- **Performance-first** using CSS transforms and opacity
- **Reduced motion support** for accessibility
- **Consistent timing** across the application

### Animation Components

```typescript
// lib/animations.ts

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4 }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4, ease: "easeOut" }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

export const heroSlide = {
  initial: { opacity: 0, scale: 1.1 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: "easeOut" }
};
```

### Animation Implementation

#### Scroll-Triggered Animations
```typescript
// components/animations/ScrollReveal.tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
}

export function ScrollReveal({ 
  children, 
  direction = 'up',
  delay = 0 
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.1, 0.25, 1] 
      }}
    >
      {children}
    </motion.div>
  );
}
```

#### Hover Effects
```typescript
// Service Card hover effect
<motion.div
  whileHover={{ 
    y: -8,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
  }}
  transition={{ duration: 0.3 }}
>
  {/* Card content */}
</motion.div>
```

### Animation Timing Guidelines

| Animation Type | Duration | Easing |
|----------------|----------|--------|
| Micro-interactions | 150-200ms | ease-out |
| Hover effects | 200-300ms | ease |
| Page transitions | 300-400ms | ease-in-out |
| Scroll reveals | 500-600ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hero animations | 800-1000ms | ease-out |
| Stagger delay | 100ms | - |

---

## 7. State Management

### State Architecture

Given the primarily static nature of this website, we'll use:
- **React useState/useReducer** for local component state
- **React Context** for global UI state (theme, mobile menu)
- **Server Components** for data fetching where possible

### Context Providers

```typescript
// contexts/ThemeContext.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme;
    if (saved) setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

```typescript
// contexts/MobileMenuContext.tsx
'use client';

import { createContext, useContext, useState } from 'react';

interface MobileMenuContextType {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  open: () => void;
}

const MobileMenuContext = createContext<MobileMenuContextType | undefined>(undefined);

export function MobileMenuProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MobileMenuContext.Provider value={{
      isOpen,
      toggle: () => setIsOpen(!isOpen),
      close: () => setIsOpen(false),
      open: () => setIsOpen(true),
    }}>
      {children}
    </MobileMenuContext.Provider>
  );
}
```

### Form State Management

```typescript
// hooks/useContactForm.ts
import { useState } from 'react';
import { ContactFormData } from '@/types/contact';

export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    setFormData,
    errors,
    isSubmitting,
    isSuccess,
    handleSubmit,
  };
}
```

---

## 8. Performance Optimization

### Core Web Vitals Targets

| Metric | Target | Current WordPress |
|--------|--------|-------------------|
| LCP (Largest Contentful Paint) | < 2.5s | ~4-5s |
| FID (First Input Delay) | < 100ms | ~200ms |
| CLS (Cumulative Layout Shift) | < 0.1 | ~0.15 |
| FCP (First Contentful Paint) | < 1.8s | ~3s |
| TTFB (Time to First Byte) | < 600ms | ~800ms |

### Optimization Strategies

#### 1. Image Optimization
```typescript
// next.config.js
module.exports = {
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
};

// Component usage
import Image from 'next/image';

<Image
  src="/images/services/electric-motor.jpg"
  alt="Electric Motor Casting"
  width={800}
  height={600}
  priority // For above-fold images
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

#### 2. Code Splitting
```typescript
// Dynamic imports for heavy components
import dynamic from 'next/dynamic';

const HeroSlider = dynamic(() => import('@/components/sections/HeroSlider'), {
  ssr: false,
  loading: () => <HeroSkeleton />
});

const ContactMap = dynamic(() => import('@/components/sections/ContactMap'), {
  ssr: false,
});
```

#### 3. Font Optimization
```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
```

#### 4. Static Generation
```typescript
// For blog posts
export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const revalidate = 3600; // ISR: Revalidate every hour
```

#### 5. Route Prefetching
```typescript
// Navigation with prefetching
import Link from 'next/link';

<Link href="/services" prefetch={true}>
  Services
</Link>
```

### Performance Checklist

- [ ] Enable gzip/brotli compression
- [ ] Implement proper caching headers
- [ ] Lazy load below-fold images
- [ ] Use `will-change` sparingly for animations
- [ ] Minimize JavaScript bundle size
- [ ] Use CSS containment where appropriate
- [ ] Implement service worker for offline support (optional)

---

## 9. Build & Deployment

### Build Configuration

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Static export
  distDir: 'dist',
  images: {
    unoptimized: true, // Required for static export
  },
  trailingSlash: true, // For clean URLs
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
};

module.exports = nextConfig;
```

### Package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "analyze": "ANALYZE=true next build"
  }
}
```

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://miracleferrocast.com
NEXT_PUBLIC_COMPANY_NAME="Miracle Ferrocast"
CONTACT_EMAIL=info@miracleferrocast.com
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
```

### Deployment Options

#### Option 1: Static Export (Recommended)
```bash
npm run build
# Deploy dist/ folder to any static host
```

#### Option 2: Vercel (Full Next.js features)
```bash
# Connect GitHub repo to Vercel
# Automatic deployments on push
```

#### Option 3: Docker
```dockerfile
# Dockerfile
FROM node:18-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
ENV PORT=3000
CMD ["npx", "serve", "dist"]
```

---

## 10. Data Structure

### Services Data

```typescript
// data/services.ts
export const services: Service[] = [
  {
    id: '1',
    slug: 'electric-motor-casting',
    title: 'Electric Motor Casting',
    shortDescription: 'High-quality castings for electric motors with precision engineering.',
    fullDescription: 'Our electric motor castings...',
    image: {
      src: '/images/services/electric-motor-casting.jpg',
      alt: 'Electric Motor Casting',
    },
    features: [
      'High conductivity materials',
      'Precision machined surfaces',
      'Custom specifications available',
    ],
    process: [
      { number: 1, title: 'Pattern Making', description: '...' },
      { number: 2, title: 'Mold Preparation', description: '...' },
      { number: 3, title: 'Pouring', description: '...' },
      { number: 4, title: 'Finishing', description: '...' },
    ],
    meta: {
      title: 'Electric Motor Casting | Miracle Ferrocast',
      description: '...',
    },
  },
  // ... other services
];
```

### Machines Data

```typescript
// data/machines.ts
export const machines: Machine[] = [
  {
    id: '1',
    name: 'CNC Vertical Machining Center',
    category: 'machining',
    description: 'High-precision CNC machining for complex castings.',
    image: { src: '/images/machines/cnc-vcm.jpg', alt: 'CNC VCM' },
    specifications: [
      { label: 'Table Size', value: '1000 x 500 mm' },
      { label: 'Spindle Speed', value: '8000 RPM' },
      { label: 'Accuracy', value: '±0.005 mm' },
    ],
    capabilities: ['Milling', 'Drilling', 'Tapping', 'Boring'],
    featured: true,
  },
  // ... other machines
];
```

---

## 11. Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#e04622',
          50: '#fef2f0',
          100: '#fce5e0',
          200: '#f9cfc5',
          300: '#f4ae9d',
          400: '#ec8269',
          500: '#e04622',
          600: '#d13d1a',
          700: '#ae3014',
          800: '#8f2a15',
          900: '#762816',
        },
        secondary: {
          DEFAULT: '#1a1a1a',
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#1a1a1a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};

export default config;
```

---

## 12. Implementation Checklist

### Phase 1: Setup & Foundation
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up folder structure
- [ ] Install dependencies (framer-motion, etc.)
- [ ] Configure ESLint and Prettier

### Phase 2: Core Components
- [ ] Create layout components (Header, Footer)
- [ ] Build UI component library
- [ ] Create animation components
- [ ] Set up TypeScript types

### Phase 3: Page Development
- [ ] Home page with hero slider
- [ ] Company/About page
- [ ] Services listing page
- [ ] Service detail pages
- [ ] Machines page
- [ ] Blog listing and detail pages
- [ ] Contact page with form

### Phase 4: Polish & Optimization
- [ ] Implement all animations
- [ ] Add responsive design
- [ ] Optimize images
- [ ] Performance testing
- [ ] SEO optimization
- [ ] Accessibility audit

### Phase 5: Deployment
- [ ] Build and test production
- [ ] Configure hosting
- [ ] Set up domain
- [ ] Deploy and verify

---

## Summary

This architecture plan provides a comprehensive roadmap for migrating the Miracle Ferrocast website to Next.js. The approach prioritizes:

1. **Performance** - Static generation, optimized images, minimal JavaScript
2. **Maintainability** - TypeScript, component-based architecture, clear file structure
3. **User Experience** - Smooth animations, fast load times, responsive design
4. **SEO** - Proper metadata, semantic HTML, fast Core Web Vitals
5. **Scalability** - Modular components, type-safe data structures

The estimated result will be a modern, fast, and maintainable website that significantly outperforms the current WordPress implementation.
