# Route Structure (App Router)

## Route Map

| Route | File | Description | Page Type |
|-------|------|-------------|-----------|
| `/` | `app/(routes)/page.tsx` | Home page with hero slider | Static |
| `/company` | `app/(routes)/company/page.tsx` | About company | Static |
| `/services` | `app/(routes)/services/page.tsx` | Services listing | Static |
| `/services/electric-motor-casting` | `app/(routes)/services/electric-motor-casting/page.tsx` | Service detail | Static |
| `/services/end-shield-casting` | `app/(routes)/services/end-shield-casting/page.tsx` | Service detail | Static |
| `/services/gear-box-casting` | `app/(routes)/services/gear-box-casting/page.tsx` | Service detail | Static |
| `/services/precision-casting` | `app/(routes)/services/precision-casting/page.tsx` | Service detail | Static |
| `/machines` | `app/(routes)/machines/page.tsx` | Machines showcase | Static |
| `/blog` | `app/(routes)/blog/page.tsx` | Blog listing | Static + ISR |
| `/blog/[slug]` | `app/(routes)/blog/[slug]/page.tsx` | Blog post (dynamic) | Dynamic |
| `/contact` | `app/(routes)/contact/page.tsx` | Contact page | Static |
| `/api/contact` | `app/api/contact/route.ts` | Contact form API | API Route |

## Route Groups

```
app/
├── (marketing)/          # Marketing pages with main layout
│   ├── page.tsx          # Home
│   ├── layout.tsx        # Marketing layout
│   ├── company/
│   │   └── page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   ├── electric-motor-casting/
│   │   │   └── page.tsx
│   │   ├── end-shield-casting/
│   │   │   └── page.tsx
│   │   ├── gear-box-casting/
│   │   │   └── page.tsx
│   │   └── precision-casting/
│   │       └── page.tsx
│   ├── machines/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   └── contact/
│       └── page.tsx
├── api/
│   └── contact/
│       └── route.ts
├── layout.tsx            # Root layout
├── globals.css
└── loading.tsx           # Global loading state
```

## Page Implementations

### Home Page
```typescript
// app/(marketing)/page.tsx
import { HeroSlider } from '@/components/sections/HeroSlider';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { CTASection } from '@/components/sections/CTASection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Miracle Ferrocast | Premium Casting Solutions Since 1985',
  description: 'Leading manufacturer of high-quality ferrous castings...',
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ServicesGrid />
      <ProcessSteps />
      <CTASection />
    </>
  );
}
```

### Company Page
```typescript
// app/(marketing)/company/page.tsx
import { Hero } from '@/components/sections/Hero';
import { CompanyInfo } from '@/components/sections/CompanyInfo';
import { Milestones } from '@/components/sections/Milestones';
import { Stats } from '@/components/sections/Stats';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Miracle Ferrocast',
  description: 'Learn about Miracle Ferrocast\'s 35+ years of excellence...',
};

export default function CompanyPage() {
  return (
    <>
      <Hero 
        title="About Miracle Ferrocast"
        subtitle="Excellence in casting since 1985"
      />
      <CompanyInfo />
      <Stats />
      <Milestones />
    </>
  );
}
```

### Services Listing Page
```typescript
// app/(marketing)/services/page.tsx
import { Hero } from '@/components/sections/Hero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { services } from '@/data/services';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | Miracle Ferrocast',
  description: 'Explore our comprehensive casting services...',
};

export default function ServicesPage() {
  return (
    <>
      <Hero 
        title="Our Services"
        subtitle="Precision casting solutions for every industry"
      />
      <ServicesGrid services={services} />
    </>
  );
}
```

### Service Detail Page
```typescript
// app/(marketing)/services/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { ServiceDetail } from '@/components/sections/ServiceDetail';
import { ProcessSteps } from '@/components/sections/ProcessSteps';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: 'Service Not Found' };
  
  return {
    title: service.meta.title,
    description: service.meta.description,
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);
  
  if (!service) {
    notFound();
  }
  
  return (
    <>
      <ServiceDetail service={service} />
      {service.process && <ProcessSteps steps={service.process} />}
    </>
  );
}
```

### Blog Listing Page
```typescript
// app/(marketing)/blog/page.tsx
import { Hero } from '@/components/sections/Hero';
import { BlogGrid } from '@/components/sections/BlogGrid';
import { getAllBlogPosts } from '@/lib/blog';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Miracle Ferrocast',
  description: 'Latest news and insights from the casting industry...',
};

export const revalidate = 3600; // ISR: Revalidate every hour

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  
  return (
    <>
      <Hero 
        title="Our Blog"
        subtitle="Insights and updates from the casting industry"
      />
      <BlogGrid posts={posts} />
    </>
  );
}
```

### Blog Post Page
```typescript
// app/(marketing)/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getBlogPost, getAllBlogPosts } from '@/lib/blog';
import { BlogPostContent } from '@/components/sections/BlogPostContent';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await getBlogPost(params.slug);
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: post.meta.title,
    description: post.meta.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPost(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return <BlogPostContent post={post} />;
}
```

### Contact Page
```typescript
// app/(marketing)/contact/page.tsx
import { Hero } from '@/components/sections/Hero';
import { ContactForm } from '@/components/sections/ContactForm';
import { ContactInfo } from '@/components/sections/ContactInfo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Miracle Ferrocast',
  description: 'Get in touch with Miracle Ferrocast for all your casting needs...',
};

export default function ContactPage() {
  return (
    <>
      <Hero 
        title="Contact Us"
        subtitle="We'd love to hear from you"
      />
      <div className="grid lg:grid-cols-2 gap-12">
        <ContactForm />
        <ContactInfo />
      </div>
    </>
  );
}
```

### Contact API Route
```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ContactFormData } from '@/types/contact';

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();
    
    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Send email logic here
    // await sendContactEmail(data);
    
    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
```

## Layout Structure

### Root Layout
```typescript
// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Miracle Ferrocast | Premium Casting Solutions',
    template: '%s | Miracle Ferrocast',
  },
  description: 'Leading manufacturer of high-quality ferrous castings since 1985...',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
```

### Marketing Layout
```typescript
// app/(marketing)/layout.tsx
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
```

## Navigation Structure

```typescript
// config/navigation.ts
import { NavItem } from '@/types';

export const mainNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Company', href: '/company' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Electric Motor Casting', href: '/services/electric-motor-casting' },
      { label: 'End Shield Casting', href: '/services/end-shield-casting' },
      { label: 'Gear Box Casting', href: '/services/gear-box-casting' },
      { label: 'Precision Casting', href: '/services/precision-casting' },
    ],
  },
  { label: 'Machines', href: '/machines' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const footerNavigation = {
  services: [
    { label: 'Electric Motor Casting', href: '/services/electric-motor-casting' },
    { label: 'End Shield Casting', href: '/services/end-shield-casting' },
    { label: 'Gear Box Casting', href: '/services/gear-box-casting' },
    { label: 'Precision Casting', href: '/services/precision-casting' },
  ],
  company: [
    { label: 'About Us', href: '/company' },
    { label: 'Our Machines', href: '/machines' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
};
```
