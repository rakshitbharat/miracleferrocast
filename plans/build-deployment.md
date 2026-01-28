# Build & Deployment Strategy

## Build Configuration

### Next.js Configuration
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for deployment to any static host
  output: 'export',
  distDir: 'dist',
  
  // Image optimization (required for static export)
  images: {
    unoptimized: true,
  },
  
  // Clean URLs (no .html extension)
  trailingSlash: true,
  
  // Compression
  compress: true,
  
  // Remove X-Powered-By header
  poweredByHeader: false,
  
  // Generate ETags for caching
  generateEtags: true,
  
  // Strict mode for development
  reactStrictMode: true,
  
  // Experimental features (optional)
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
};

module.exports = nextConfig;
```

### TypeScript Configuration
```json
// tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## Package.json Scripts

```json
{
  "name": "miracle-ferrocast",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "analyze": "ANALYZE=true next build",
    "clean": "rm -rf .next dist",
    "export": "next build",
    "serve": "npx serve dist"
  },
  "dependencies": {
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "14.0.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.3.0",
    "typescript": "^5.0.0",
    "@next/bundle-analyzer": "^14.0.0"
  }
}
```

## Environment Variables

### Development
```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_COMPANY_NAME="Miracle Ferrocast"
NEXT_PUBLIC_COMPANY_PHONE="+91 98252 19080"
NEXT_PUBLIC_COMPANY_EMAIL="info@miracleferrocast.com"

# Contact form (optional - for email service)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=info@miracleferrocast.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Production
```bash
# .env.production
NEXT_PUBLIC_SITE_URL=https://miracleferrocast.com
NEXT_PUBLIC_COMPANY_NAME="Miracle Ferrocast"
NEXT_PUBLIC_COMPANY_PHONE="+91 98252 19080"
NEXT_PUBLIC_COMPANY_EMAIL="info@miracleferrocast.com"
```

## Deployment Options

### Option 1: Static Export (Recommended)

Best for: Simple deployment to any static hosting provider

```bash
# Build static site
npm run build

# Output will be in 'dist/' folder
# Deploy dist/ folder to any static host
```

**Supported Hosts:**
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Cloudflare Pages

### Option 2: Vercel (Full Next.js Features)

Best for: Server-side rendering, API routes, edge functions

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect GitHub repo for automatic deployments
```

**vercel.json Configuration:**
```json
{
  "version": 2,
  "buildCommand": "next build",
  "outputDirectory": "dist",
  "framework": "nextjs",
  "regions": ["bom1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

### Option 3: Docker Deployment

Best for: Self-hosted, Kubernetes, or enterprise environments

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

# Install serve
RUN npm install -g serve

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["serve", "dist", "-l", "3000"]
```

**Docker Compose:**
```yaml
# docker-compose.yml
version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

### Option 4: GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Type check
        run: npm run type-check
      
      - name: Lint
        run: npm run lint
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Netlify
        if: github.ref == 'refs/heads/main'
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: './dist'
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: "Deploy from GitHub Actions"
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript errors resolved (`npm run type-check`)
- [ ] ESLint passes (`npm run lint`)
- [ ] No console.log statements in production code
- [ ] All TODO comments resolved or documented

### Performance
- [ ] Lighthouse score > 90
- [ ] All images optimized
- [ ] Fonts properly loaded
- [ ] No render-blocking resources

### SEO
- [ ] All pages have proper meta titles
- [ ] All pages have meta descriptions
- [ ] Open Graph tags configured
- [ ] robots.txt configured
- [ ] sitemap.xml generated

### Accessibility
- [ ] All images have alt text
- [ ] Color contrast meets WCAG 2.1 AA
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] ARIA labels where needed

### Security
- [ ] Environment variables not exposed
- [ ] No sensitive data in code
- [ ] Security headers configured
- [ ] HTTPS enforced

### Testing
- [ ] Manual testing on desktop
- [ ] Manual testing on mobile
- [ ] Cross-browser testing
- [ ] Form submissions work
- [ ] Navigation works correctly

## Post-Deployment Verification

### Immediate Checks
- [ ] Site loads without errors
- [ ] All pages accessible
- [ ] Images display correctly
- [ ] Forms submit successfully
- [ ] Links work correctly
- [ ] Mobile responsive

### Performance Verification
- [ ] Run Lighthouse audit
- [ ] Check Core Web Vitals
- [ ] Verify image optimization
- [ ] Check bundle size

### Monitoring Setup
- [ ] Google Analytics connected
- [ ] Search Console verified
- [ ] Uptime monitoring configured
- [ ] Error tracking (Sentry/LogRocket) - optional

## Rollback Strategy

### Version Control
```bash
# Tag releases
git tag -a v1.0.0 -m "Initial production release"
git push origin v1.0.0

# Rollback to previous version
git revert HEAD
git push origin main
```

### Deployment Platforms

**Vercel:**
- Instant rollback through dashboard
- Previous deployments always available

**Netlify:**
- Publish previous deploy from deploy list
- Branch deploys for testing

**Docker:**
- Tag images with version numbers
- Rollback to previous image tag

## Domain Configuration

### DNS Records
```
Type: A
Name: @
Value: [Server IP or CDN endpoint]
TTL: 3600

Type: CNAME
Name: www
Value: miracleferrocast.com
TTL: 3600
```

### SSL/TLS
- Enable automatic SSL certificate
- Force HTTPS redirect
- Configure HSTS header

## Maintenance Plan

### Regular Updates
- [ ] Weekly: Check for security updates
- [ ] Monthly: Update dependencies
- [ ] Quarterly: Performance audit
- [ ] Annually: Major framework updates

### Monitoring
- [ ] Daily: Check uptime
- [ ] Weekly: Review analytics
- [ ] Monthly: Performance metrics
- [ ] Quarterly: Security audit

## Estimated Deployment Timeline

| Phase | Duration | Tasks |
|-------|----------|-------|
| Preparation | 1 day | Final testing, build verification |
| Domain Setup | 2-4 hours | DNS configuration, SSL setup |
| Deployment | 1-2 hours | Build and deploy |
| Verification | 2-4 hours | Testing, monitoring setup |
| **Total** | **2-3 days** | |
