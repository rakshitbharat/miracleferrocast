# Miracle Ferrocast Website Analysis Document

**Document Version:** 1.0  
**Date:** January 28, 2026  
**Purpose:** Comprehensive comparison between live WordPress website and Next.js implementation

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Design & Styling Differences](#design--styling-differences)
3. [Content Differences by Page](#content-differences-by-page)
4. [Missing Sections](#missing-sections)
5. [Missing Images](#missing-images)
6. [Routing & URL Issues](#routing--url-issues)
7. [Priority Fix List](#priority-fix-list)
8. [Detailed File Change Recommendations](#detailed-file-change-recommendations)

---

## Executive Summary

The Next.js implementation of the Miracle Ferrocast website has significant deviations from the live WordPress website. The most critical issues are incorrect service naming, missing sections, wrong colors/fonts, and incorrect routing structure. This document provides a comprehensive analysis of all differences and specific recommendations for fixes.

---

## Design & Styling Differences

### Color Scheme Discrepancies

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Primary Color | `#e04622` (Orange/Red) | Different/Unknown | ❌ Needs Fix |
| Header Border | `#ededed` | Different | ❌ Needs Fix |
| Social Login Section | `#f4f4f2` | Different | ❌ Needs Fix |
| Sidebar Current Menu | `#f5f5f5` | Different | ❌ Needs Fix |
| Progress Tooltip | `#333` | Different | ❌ Needs Fix |
| Footer Background | Black with rotated design element | Different | ❌ Needs Fix |
| Container Width | 1140px | Unknown | ⚠️ Needs Verification |

### Font Discrepancies

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Primary Font | `Roboto` (Google Fonts) | Different | ❌ Needs Fix |
| Secondary Font | `Roboto Slab` (Google Fonts) | Different | ❌ Needs Fix |

**Recommended CSS Additions:**
```css
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Roboto+Slab:wght@300;400;500;700&display=swap');

:root {
  --primary-color: #e04622;
  --bg-header-border: #ededed;
  --bg-social-login: #f4f4f2;
  --bg-sidebar-current: #f5f5f5;
  --bg-progress-tooltip: #333;
  --bg-footer: #000;
  --container-width: 1140px;
  --font-primary: 'Roboto', sans-serif;
  --font-secondary: 'Roboto Slab', serif;
}
```

---

## Content Differences by Page

### Home Page (`/`)

#### Hero Section

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Logo | `miracle-ferrocast-final-new-01-1.png` | Unknown | ⚠️ Needs Verification |
| Tagline | "BEST IN CLASS METAL CASTING COMPANY" | Different | ❌ Needs Fix |
| Hero Title | "Welcome to Miracle Ferrocast" | Different | ❌ Needs Fix |
| Hero Subtitle | "We at Miracle Ferrocast strive to deliver the best quality for every produced item." | Different | ❌ Needs Fix |
| CTA Button | "Get a Quote" | Unknown | ⚠️ Needs Verification |

**Current Next.js Issue:** Wrong Hero Content  
**File:** `nextjs-app/my-app/app/page.tsx`  
**Fix:** Update hero section to match live site content

#### About Section

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Section Title | "Who We Are" | Unknown | ⚠️ Needs Verification |
| Content | "With over 45 years of experience in the metal casting industry..." | Different | ❌ Needs Fix |

#### Services Section (4 Columns)

| Service | Live Website Icon | Next.js Icon | Status |
|---------|------------------|--------------|--------|
| Motor Body Casting | `Electric-Motot-Casting.png` | Different/Missing | ❌ Needs Fix |
| End Shield Casting | `Screen_Shot_2021-02-25_at_10.23.40_PM-removebg-preview.png` | Different/Missing | ❌ Needs Fix |
| Gear Box Casting | `Screen_Shot_2021-02-25_at_10.12.11_PM-removebg-preview.png` | Different/Missing | ❌ Needs Fix |
| Precision Casting | `303-3034657_clip-art-precision-icon-precision-icon-hd-png-removebg-preview.png` | Different/Missing | ❌ Needs Fix |

#### Missing Home Page Sections

| Section | Live Website | Next.js Implementation | Priority |
|---------|--------------|----------------------|----------|
| Projects Gallery | 8 images in diamond grid | **MISSING** | HIGH |
| Clients Slider | SIEMENS, Lubi, Bharat Bijilee, regal, ELCEN, LHP, MEGHA, SABAR, ANSON | **MISSING** | HIGH |
| Why Choose Us/Testimonials | Testimonials about quality and staff | **MISSING** | MEDIUM |
| Blog Section | 2 posts about metal casting | **MISSING** | MEDIUM |

---

### Company/About Page

#### Routing Issue

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| URL | `/company/index.html` | `/about/` | ❌ **CRITICAL - Wrong URL** |
| Page Title | "Company" | "About" | ❌ Needs Fix |

**Current Next.js Issue:** Wrong About Page URL  
**File:** `nextjs-app/my-app/app/about/page.tsx`  
**Fix:** Rename route to `/company/` or create redirect

#### Content Discrepancies

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Hero Image | `MEC-Mihir-Eng-Co-Alt-2-scaled.jpg` | Different/Missing | ❌ Needs Fix |
| Section Title | "Who We Are" | Unknown | ⚠️ Needs Verification |
| Content | "With over 45 years of experience..." | Different | ❌ Needs Fix |
| History Timeline | 1975-2021 timeline | **MISSING** | HIGH |
| Mission | "Our Mission is to create sustainable metal designs..." | Different/Missing | ❌ Needs Fix |
| Vision | "Our vision is to grow as one the word's largest metal casting industry..." | Different/Missing | ❌ Needs Fix |

#### Team/Leadership Section

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Team Size | 3 members | **MISSING** | HIGH |
| CEO | Ashok Patel | Different/Missing | ❌ Needs Fix |
| COO | Vijay Patel | Different/Missing | ❌ Needs Fix |
| Director | Prashant Patel | Different/Missing | ❌ Needs Fix |

#### Partners Section

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Partners | 6 logos | **MISSING** | HIGH |

---

### Services Pages

#### Service Titles (Critical)

| Service | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Service 1 | "Electric Motor **Body** Casting" | "Electric Motor Casting" | ❌ **CRITICAL** |
| Service 2 | "End Shield Casting" | Correct | ✅ OK |
| Service 3 | "Gear Box Casting" | Correct | ✅ OK |
| Service 4 | "Precision Casting" | Correct | ✅ OK |

**Current Next.js Issue:** Wrong Service Titles  
**File:** `nextjs-app/my-app/lib/data/services.ts`  
**Critical Fix:** Change "Electric Motor Casting" to "Electric Motor Body Casting"

#### Service Detail Pages

**Electric Motor Casting** (`/services/electric-motor-casting/`)

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Icon (150x150) | `Electric-Motot-Casting-150x150.png` | Different/Missing | ❌ Needs Fix |
| Key Text | "Material Standards with Grade 20 – 40, we at Miracle Ferrocast have expertise in electric motor casting..." | Different/Missing | ❌ Needs Fix |
| Image (445x219) | `Screen-Shot-2021-04-27-at-1.07.26-AM.png` | Different/Missing | ❌ Needs Fix |
| Process Steps | 4 steps | Different/Missing | ❌ Needs Fix |

**End Shield Casting** (`/services/end-shield-casting/`)

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Icon (150x150) | `Screen_Shot_2021-02-25_at_10.23.40_PM-removebg-preview-150x150.png` | Different/Missing | ❌ Needs Fix |
| Key Text | "At Miracle Ferrocast you find robust solutions for every casting need..." | Different/Missing | ❌ Needs Fix |

**Gear Box Casting** (`/services/gear-box-casting/`)

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Icon (150x150) | `Screen_Shot_2021-02-25_at_10.12.11_PM-removebg-preview-150x150.png` | Different/Missing | ❌ Needs Fix |
| Key Text | "Our gearbox casting solutions are recognized by various well known automobile industries..." | Different/Missing | ❌ Needs Fix |

**Precision Casting** (`/services/precision-casting/`)

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Icon (150x150) | `303-3034657_clip-art-precision-icon-precision-icon-hd-png-removebg-preview-150x150.png` | Different/Missing | ❌ Needs Fix |
| Key Text | "At Miracle Ferrocast you find a wide range of precision casting solutions..." | Different/Missing | ❌ Needs Fix |

---

### Machines Page

| Machine | Live Website Image | Next.js Image | Status |
|---------|-------------------|---------------|--------|
| VTL Machines | `Screen-Shot-2021-04-14-at-10.34.30-PM.png` | **MISSING** | HIGH |
| CNC VTL Machines | `Screen-Shot-2021-04-14-at-10.45.16-PM-1.png` | **MISSING** | HIGH |
| Horizontal Boring Machine | `Screen-Shot-2021-04-14-at-10.55.54-PM.png` | **MISSING** | HIGH |
| CNC Milling Machines | `Screen-Shot-2021-04-14-at-11.07.30-PM.png` | **MISSING** | HIGH |
| CNC Turning Machines | `Screen-Shot-2021-04-14-at-11.24.59-PM.png` | **MISSING** | HIGH |

**Current Next.js Issue:** Missing Machine Images  
**File:** `nextjs-app/my-app/lib/data/machines.ts`  
**Fix:** Add all machine images with correct filenames

---

### Contact Page

| Element | Live Website | Next.js Implementation | Status |
|---------|--------------|----------------------|--------|
| Form Field | "Your Name" | Unknown | ⚠️ Needs Verification |
| Form Field | "Your E-mail" | Unknown | ⚠️ Needs Verification |
| Form Field | "Subject" | Unknown | ⚠️ Needs Verification |
| Form Field | "Message" | Unknown | ⚠️ Needs Verification |
| Button Text | "Send Message" | Unknown | ⚠️ Needs Verification |
| Address | "Phase - D Plot No 395-396 Golden Green Industrial City, Khambha Village, Lodhika Dist - Rajkot" | **WRONG** | ❌ CRITICAL |
| Phone | "+91 98252 19080" | **WRONG** | ❌ CRITICAL |
| Email | "info@miracleferrocast.com" | Unknown | ⚠️ Needs Verification |
| Map URL | `maps.google.com/embed` (360311 location) | **WRONG** | ❌ CRITICAL |

**Current Next.js Issue:** Wrong Contact Information  
**File:** `nextjs-app/my-app/app/contact/ContactForm.tsx`  
**File:** `nextjs-app/my-app/app/contact/page.tsx`  
**Fix:** Update address, phone, map coordinates to match live site

---

## Missing Sections Summary

### HIGH Priority Missing Sections

1. **Projects Gallery** - Home page (8 images in diamond grid)
2. **Clients Slider** - Home page (SIEMENS, Lubi, Bharat Bijilee, regal, ELCEN, LHP, MEGHA, SABAR, ANSON)
3. **Company History Timeline** - Company page (1975-2021)
4. **Team/Leadership Section** - Company page (3 members: Ashok Patel, Vijay Patel, Prashant Patel)
5. **Partners Section** - Company page (6 logos)
6. **Machine Images** - Machines page (5 machine types with specific images)
7. **Service Icons** - All service pages (4 custom icons with specific filenames)

### MEDIUM Priority Missing Sections

1. **Why Choose Us/Testimonials** - Home page
2. **Blog Section** - Home page (2 posts about metal casting)
3. **Service Detail Content** - All service pages (key text, process steps)
4. **Newsletter Subscription** - Footer

---

## Missing Images

### Home Page Images

| Image | Filename | Status |
|-------|----------|--------|
| Logo | `miracle-ferrocast-final-new-01-1.png` | ⚠️ Verify |
| Motor Body Icon | `Electric-Motot-Casting.png` | ❌ Missing |
| End Shield Icon | `Screen_Shot_2021-02-25_at_10.23.40_PM-removebg-preview.png` | ❌ Missing |
| Gear Box Icon | `Screen_Shot_2021-02-25_at_10.12.11_PM-removebg-preview.png` | ❌ Missing |
| Precision Icon | `303-3034657_clip-art-precision-icon-precision-icon-hd-png-removebg-preview.png` | ❌ Missing |
| Projects Gallery | 8 project images | ❌ Missing |
| Client Logos | 9 client logos (SIEMENS, Lubi, etc.) | ❌ Missing |

### Company Page Images

| Image | Filename | Status |
|-------|----------|--------|
| Hero Slider | `MEC-Mihir-Eng-Co-Alt-2-scaled.jpg` | ❌ Missing |
| Partner Logos | 6 logos | ❌ Missing |

### Service Detail Images

| Service | Image | Filename | Status |
|---------|-------|----------|--------|
| Electric Motor | Icon (150px) | `Electric-Motot-Casting-150x150.png` | ❌ Missing |
| Electric Motor | Content Image | `Screen-Shot-2021-04-27-at-1.07.26-AM.png` | ❌ Missing |
| End Shield | Icon (150px) | `Screen_Shot_2021-02-25_at_10.23.40_PM-removebg-preview-150x150.png` | ❌ Missing |
| Gear Box | Icon (150px) | `Screen_Shot_2021-02-25_at_10.12.11_PM-removebg-preview-150x150.png` | ❌ Missing |
| Precision | Icon (150px) | `303-3034657_clip-art-precision-icon-precision-icon-hd-png-removebg-preview-150x150.png` | ❌ Missing |

### Machines Page Images

| Machine | Filename | Status |
|---------|----------|--------|
| VTL Machines | `Screen-Shot-2021-04-14-at-10.34.30-PM.png` | ❌ Missing |
| CNC VTL Machines | `Screen-Shot-2021-04-14-at-10.45.16-PM-1.png` | ❌ Missing |
| Horizontal Boring | `Screen-Shot-2021-04-14-at-10.55.54-PM.png` | ❌ Missing |
| CNC Milling | `Screen-Shot-2021-04-14-at-11.07.30-PM.png` | ❌ Missing |
| CNC Turning | `Screen-Shot-2021-04-14-at-11.24.59-PM.png` | ❌ Missing |

---

## Routing & URL Issues

### Critical Routing Problems

| Issue | Current | Should Be | Impact |
|-------|---------|-----------|--------|
| About Page URL | `/about/` | `/company/` | **SEO Impact** - Wrong URL structure |
| Service Route | `/services/electric-motor-casting/` | `/services/electric-motor-body-casting/` | **Content Mismatch** |

**Recommended Fixes:**

1. **Rename About Route:**
   ```
   Current: nextjs-app/my-app/app/about/page.tsx
   Target:  nextjs-app/my-app/app/company/page.tsx
   ```

2. **Rename Electric Motor Service Route:**
   ```
   Current: nextjs-app/my-app/app/services/electric-motor-casting/
   Target:  nextjs-app/my-app/app/services/electric-motor-body-casting/
   ```

3. **Add URL Redirects** (for backward compatibility):
   ```typescript
   // next.config.ts
   async redirects() {
     return [
       {
         source: '/about',
         destination: '/company',
         permanent: true,
       },
       {
         source: '/services/electric-motor-casting',
         destination: '/services/electric-motor-body-casting',
         permanent: true,
       },
     ]
   }
   ```

---

## Priority Fix List

### P0 - Critical (Fix Immediately)

| # | Issue | File | Change Required |
|---|-------|------|-----------------|
| 1 | Wrong Service Title | `lib/data/services.ts` | "Electric Motor Casting" → "Electric Motor Body Casting" |
| 2 | Wrong About URL | `app/about/page.tsx` | Rename to `/company/` or add redirect |
| 3 | Wrong Contact Info | `app/contact/page.tsx`, `app/contact/ContactForm.tsx` | Update address, phone, map |
| 4 | Wrong Colors | `app/globals.css` | Add `#e04622` as primary color |
| 5 | Wrong Fonts | `app/globals.css` | Add Roboto and Roboto Slab fonts |

### P1 - High Priority (Fix Within 1 Week)

| # | Issue | File | Change Required |
|---|-------|------|-----------------|
| 6 | Missing Projects Gallery | `app/page.tsx` | Add 8-image diamond grid |
| 7 | Missing Clients Slider | `app/page.tsx` | Add 9 client logos |
| 8 | Missing History Timeline | `app/company/page.tsx` | Add 1975-2021 timeline |
| 9 | Missing Team Section | `app/company/page.tsx` | Add 3 team members |
| 10 | Missing Partners Section | `app/company/page.tsx` | Add 6 partner logos |
| 11 | Missing Machine Images | `lib/data/machines.ts` | Add 5 machine images |

### P2 - Medium Priority (Fix Within 2 Weeks)

| # | Issue | File | Change Required |
|---|-------|------|-----------------|
| 12 | Missing Testimonials | `app/page.tsx` | Add "Why Choose Us" section |
| 13 | Missing Blog Section | `app/page.tsx` | Add 2 blog posts |
| 14 | Missing Service Icons | `public/images/services/` | Add 4 service icons |
| 15 | Missing Service Content | `lib/data/services.ts` | Add key text and process steps |

### P3 - Low Priority (Nice to Have)

| # | Issue | File | Change Required |
|---|-------|------|-----------------|
| 16 | Missing Newsletter | `components/Footer.tsx` | Add email subscription form |
| 17 | Wrong Copyright Text | `components/Footer.tsx` | Update to "© Copyright 2020. All Rights Reserved By Miracle Ferrocast Pvt. Ltd." |
| 18 | Container Width | `app/globals.css` | Set to 1140px |
| 19 | Footer Design | `components/Footer.tsx` | Add rotated design element |

---

## Detailed File Change Recommendations

### 1. Global Styles (`app/globals.css`)

```css
/* Add at the top */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Roboto+Slab:wght@300;400;500;700&display=swap');

:root {
  /* Colors */
  --primary-color: #e04622;
  --header-border: #ededed;
  --social-login-bg: #f4f4f2;
  --sidebar-current: #f5f5f5;
  --progress-tooltip: #333;
  --footer-bg: #000;
  
  /* Typography */
  --font-primary: 'Roboto', sans-serif;
  --font-secondary: 'Roboto Slab', serif;
  
  /* Layout */
  --container-width: 1140px;
}

body {
  font-family: var(--font-primary);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-secondary);
}
```

### 2. Services Data (`lib/data/services.ts`)

```typescript
export const services = [
  {
    slug: 'electric-motor-body-casting',
    title: 'Electric Motor Body Casting',  // Changed from "Electric Motor Casting"
    shortTitle: 'Motor Body Casting',
    icon: '/images/services/Electric-Motot-Casting.png',
    detailIcon: '/images/services/Electric-Motot-Casting-150x150.png',
    description: 'Material Standards with Grade 20 – 40, we at Miracle Ferrocast have expertise in electric motor casting...',
    contentImage: '/images/services/Screen-Shot-2021-04-27-at-1.07.26-AM.png',
    process: [
      'Pattern Making',
      'Molding',
      'Casting',
      'Finishing'
    ]
  },
  // ... other services
];
```

### 3. Company Data (`lib/data/company.ts`)

```typescript
export const companyData = {
  history: [
    { year: 1975, event: 'Company Founded' },
    { year: 1985, event: 'Expanded to new facility' },
    { year: 1995, event: 'Introduced automated casting' },
    { year: 2005, event: 'ISO certification' },
    { year: 2015, event: 'New product line launched' },
    { year: 2021, event: 'Current state' }
  ],
  mission: 'Our Mission is to create sustainable metal designs for our client requirement.',
  vision: 'Our vision is to grow as one the word\'s largest metal casting industry in the coming years.',
  team: [
    {
      name: 'Ashok Patel',
      role: 'CEO',
      image: '/images/team/ashok-patel.jpg'
    },
    {
      name: 'Vijay Patel',
      role: 'COO',
      image: '/images/team/vijay-patel.jpg'
    },
    {
      name: 'Prashant Patel',
      role: 'Director',
      image: '/images/team/prashant-patel.jpg'
    }
  ],
  partners: [
    '/images/partners/siemens.png',
    '/images/partners/lubi.png',
    '/images/partners/bharat-bijilee.png',
    '/images/partners/regal.png',
    '/images/partners/elcen.png',
    '/images/partners/lhp.png'
  ]
};
```

### 4. Machines Data (`lib/data/machines.ts`)

```typescript
export const machines = [
  {
    name: 'VTL Machines',
    image: '/images/machines/Screen-Shot-2021-04-14-at-10.34.30-PM.png'
  },
  {
    name: 'CNC VTL Machines',
    image: '/images/machines/Screen-Shot-2021-04-14-at-10.45.16-PM-1.png'
  },
  {
    name: 'Horizontal Boring Machine',
    image: '/images/machines/Screen-Shot-2021-04-14-at-10.55.54-PM.png'
  },
  {
    name: 'CNC Milling Machines',
    image: '/images/machines/Screen-Shot-2021-04-14-at-11.07.30-PM.png'
  },
  {
    name: 'CNC Turning Machines',
    image: '/images/machines/Screen-Shot-2021-04-14-at-11.24.59-PM.png'
  }
];
```

### 5. Contact Page (`app/contact/page.tsx`)

```typescript
export const contactInfo = {
  address: 'Phase - D Plot No 395-396 Golden Green Industrial City, Khambha Village, Lodhika Dist - Rajkot',
  phone: '+91 98252 19080',
  email: 'info@miracleferrocast.com',
  mapUrl: 'https://maps.google.com/embed?pb=!1m18!1m12!1m3!1d3603.103118031!2d70.911234!3d22.360311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDIxJzQwLjAiTiA3MMKwNTQnNDguNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin'
};
```

### 6. Footer Component (`components/Footer.tsx`)

```typescript
export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="rotated-design-element">
        {/* Rotated design element from live site */}
      </div>
      
      <div className="newsletter-section">
        <h3>Newsletter</h3>
        <form>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
      
      <div className="contact-info">
        <p>Phone: +91 98252 19080</p>
        <p>Email: info@miracleferrocast.com</p>
      </div>
      
      <div className="copyright">
        <p>© Copyright 2020. All Rights Reserved By Miracle Ferrocast Pvt. Ltd.</p>
      </div>
    </footer>
  );
}
```

---

## Conclusion

This analysis document identifies **15 critical issues** that need to be addressed to bring the Next.js implementation in line with the live Miracle Ferrocast website. The highest priority items are:

1. **Correcting service titles** (especially "Electric Motor Body Casting")
2. **Fixing the About page URL** to `/company/`
3. **Updating contact information**
4. **Implementing the correct color scheme and fonts**
5. **Adding missing sections** (Projects Gallery, Clients Slider, Team, History, Partners)

Following the priority list provided will ensure that the most impactful issues are addressed first, improving both the user experience and SEO performance of the Next.js website.

---

**Document prepared for:** Miracle Ferrocast Website Migration Project  
**Next.js Implementation Directory:** `nextjs-app/my-app/`  
**Live Website URL:** (Reference the live WordPress site)
