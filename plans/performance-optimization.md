# Performance Optimization Strategy

## Core Web Vitals Targets

| Metric | Target | Current WordPress | Priority |
|--------|--------|-------------------|----------|
| LCP (Largest Contentful Paint) | < 2.5s | ~4-5s | High |
| FID (First Input Delay) | < 100ms | ~200ms | High |
| CLS (Cumulative Layout Shift) | < 0.1 | ~0.15 | High |
| FCP (First Contentful Paint) | < 1.8s | ~3s | Medium |
| TTFB (Time to First Byte) | < 600ms | ~800ms | Medium |
| INP (Interaction to Next Paint) | < 200ms | ~300ms | High |

## Optimization Strategies

### 1. Image Optimization

#### Next.js Image Configuration
```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};
```

#### Image Component Usage
```typescript
import Image from 'next/image';

// Hero image with priority loading
<Image
  src="/images/hero/hero-1.jpg"
  alt="Miracle Ferrocast Facility"
  width={1920}
  height={1080}
  priority
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..." // Base64 encoded tiny image
  quality={85}
/>

// Service card image with lazy loading
<Image
  src="/images/services/electric-motor.jpg"
  alt="Electric Motor Casting"
  width={600}
  height={400}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>

// Responsive image
<Image
  src="/images/machines/cnc-machine.jpg"
  alt="CNC Machine"
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

#### Image Optimization Checklist
- [ ] Convert all images to WebP/AVIF format
- [ ] Implement responsive images with `sizes` attribute
- [ ] Use `priority` for above-fold images
- [ ] Add blur placeholders for better perceived performance
- [ ] Optimize image quality (80-85% for photos)
- [ ] Implement lazy loading for below-fold images

### 2. Code Splitting & Lazy Loading

#### Dynamic Imports
```typescript
// components/DynamicComponents.tsx
import dynamic from 'next/dynamic';

// Lazy load heavy components
const HeroSlider = dynamic(() => import('@/components/sections/HeroSlider'), {
  ssr: false,
  loading: () => <HeroSkeleton />,
});

const ContactMap = dynamic(() => import('@/components/sections/ContactMap'), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

const ImageGallery = dynamic(() => import('@/components/sections/ImageGallery'), {
  loading: () => <GallerySkeleton />,
});
```

#### Route-Based Code Splitting
```typescript
// app/(marketing)/services/page.tsx
import { Suspense } from 'react';
import { ServicesGridSkeleton } from '@/components/skeletons/ServicesGridSkeleton';

export default function ServicesPage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<ServicesGridSkeleton />}>
        <ServicesGrid />
      </Suspense>
    </>
  );
}
```

### 3. Font Optimization

#### Next.js Font Optimization
```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';
import localFont from 'next/font/local';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

// Or use local fonts
const customFont = localFont({
  src: [
    {
      path: '../public/fonts/CustomFont-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/CustomFont-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-custom',
  display: 'swap',
});
```

#### Font Loading Strategy
```html
<!-- Preconnect to font CDN -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

### 4. Static Generation & ISR

#### Static Page Generation
```typescript
// app/(marketing)/services/[slug]/page.tsx
import { services } from '@/data/services';

// Generate static pages at build time
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Revalidate every hour (ISR)
export const revalidate = 3600;

export default function ServicePage({ params }: { params: { slug: string } }) {
  // Page component
}
```

#### Dynamic Rendering with Caching
```typescript
// app/(marketing)/blog/page.tsx
import { getAllBlogPosts } from '@/lib/blog';

export const revalidate = 3600; // 1 hour
export const dynamic = 'force-static';

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  return <BlogGrid posts={posts} />;
}
```

### 5. Caching Strategy

#### Next.js Cache Configuration
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(js|css)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

#### API Route Caching
```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  // Contact form handling
  return NextResponse.json(
    { message: 'Success' },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
```

### 6. Bundle Optimization

#### Analyzing Bundle Size
```bash
# Install bundle analyzer
npm install --save-dev @next/bundle-analyzer

# Run analysis
ANALYZE=true npm run build
```

```javascript
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // ... config
});
```

#### Tree Shaking
```typescript
// Import only what you need
import { motion } from 'framer-motion'; // Good
import * as framerMotion from 'framer-motion'; // Bad - imports everything

// Use specific imports from libraries
import { format } from 'date-fns'; // Good
import dateFns from 'date-fns'; // Bad
```

### 7. CSS Optimization

#### Tailwind CSS Configuration
```javascript
// tailwind.config.ts
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  purge: {
    enabled: process.env.NODE_ENV === 'production',
    content: [
      './app/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
    ],
  },
  theme: {
    // ... theme config
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
```

#### CSS Containment
```css
/* Use CSS containment for isolated components */
.service-card {
  contain: layout style paint;
}

.machine-card {
  contain: content;
}
```

### 8. Script Optimization

#### Third-Party Script Loading
```typescript
// app/layout.tsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        {/* Analytics - load after interactive */}
        <Script
          src="https://analytics.example.com/script.js"
          strategy="afterInteractive"
        />
        
        {/* Non-critical scripts - lazy load */}
        <Script
          src="https://chat-widget.example.com/widget.js"
          strategy="lazyOnload"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 9. Prefetching & Preloading

#### Link Prefetching
```typescript
// components/layout/Header.tsx
import Link from 'next/link';

export function Header() {
  return (
    <nav>
      <Link href="/services" prefetch={true}>
        Services
      </Link>
      <Link href="/contact" prefetch={true}>
        Contact
      </Link>
    </nav>
  );
}
```

#### Resource Hints
```html
<!-- Preload critical resources -->
<link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/images/hero/hero-1.webp" as="image" />

<!-- Prefetch likely navigation targets -->
<link rel="prefetch" href="/services" />
<link rel="prefetch" href="/contact" />
```

### 10. Performance Monitoring

#### Web Vitals Reporting
```typescript
// app/_components/WebVitals.tsx
'use client';

import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Send to analytics
    console.log(metric);
    
    // Example: Send to Google Analytics
    if (window.gtag) {
      window.gtag('event', metric.name, {
        value: Math.round(metric.value),
        event_category: 'Web Vitals',
        event_label: metric.id,
        non_interaction: true,
      });
    }
  });

  return null;
}
```

#### Performance Observer
```typescript
// hooks/usePerformanceMetrics.ts
import { useEffect } from 'react';

export function usePerformanceMetrics() {
  useEffect(() => {
    if ('PerformanceObserver' in window) {
      // Observe LCP
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // Observe CLS
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        console.log('CLS:', clsValue);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      return () => {
        lcpObserver.disconnect();
        clsObserver.disconnect();
      };
    }
  }, []);
}
```

## Performance Checklist

### Build-Time Optimizations
- [ ] Enable static generation for all possible pages
- [ ] Configure image optimization with WebP/AVIF
- [ ] Implement code splitting for heavy components
- [ ] Optimize font loading with `font-display: swap`
- [ ] Minimize JavaScript bundle size
- [ ] Remove unused CSS with PurgeCSS

### Runtime Optimizations
- [ ] Implement lazy loading for images and components
- [ ] Use `loading="lazy"` for below-fold images
- [ ] Add blur placeholders for images
- [ ] Implement intersection observer for scroll animations
- [ ] Use CSS containment for isolated components
- [ ] Debounce scroll and resize event handlers

### Network Optimizations
- [ ] Enable gzip/brotli compression
- [ ] Configure proper cache headers
- [ ] Use CDN for static assets
- [ ] Implement service worker for offline support (optional)
- [ ] Preload critical resources
- [ ] Prefetch likely navigation targets

### Monitoring
- [ ] Set up Core Web Vitals monitoring
- [ ] Implement real user monitoring (RUM)
- [ ] Track performance metrics over time
- [ ] Set up performance budgets
- [ ] Monitor bundle size changes

## Expected Performance Improvements

| Metric | WordPress | Next.js Target | Improvement |
|--------|-----------|----------------|-------------|
| Lighthouse Score | 45-55 | 95-100 | +75% |
| First Contentful Paint | 3.0s | 1.2s | -60% |
| Largest Contentful Paint | 4.5s | 1.8s | -60% |
| Time to Interactive | 6.0s | 2.5s | -58% |
| Total Blocking Time | 450ms | 50ms | -89% |
| Cumulative Layout Shift | 0.15 | 0.02 | -87% |
| Bundle Size | 850KB | 180KB | -79% |
