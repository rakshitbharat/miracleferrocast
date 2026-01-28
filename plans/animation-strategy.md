# Animation & Interaction Strategy

## Animation Philosophy

- **Subtle, purposeful animations** that enhance UX without distraction
- **Performance-first** using CSS transforms and opacity
- **Reduced motion support** for accessibility
- **Consistent timing** across the application
- **Brand-aligned** with industrial/professional feel

## Animation Variants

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

## Animation Components

### FadeIn Component
```typescript
// components/animations/FadeIn.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function FadeIn({ 
  children, 
  delay = 0, 
  duration = 0.5,
  className 
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### SlideIn Component
```typescript
// components/animations/SlideIn.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SlideInProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
}

export function SlideIn({ 
  children, 
  direction = 'up',
  delay = 0, 
  duration = 0.5,
  className 
}: SlideInProps) {
  const directions = {
    left: { x: -50, y: 0 },
    right: { x: 50, y: 0 },
    up: { x: 0, y: 50 },
    down: { x: 0, y: -50 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### ScrollReveal Component
```typescript
// components/animations/ScrollReveal.tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export function ScrollReveal({ 
  children, 
  direction = 'up',
  delay = 0,
  className 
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
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### StaggerContainer Component
```typescript
// components/animations/StaggerContainer.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function StaggerContainer({ 
  children, 
  staggerDelay = 0.1,
  className 
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ 
  children, 
  className 
}: { 
  children: ReactNode; 
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" }
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

## Animation Timing Guidelines

| Animation Type | Duration | Easing |
|----------------|----------|--------|
| Micro-interactions | 150-200ms | ease-out |
| Hover effects | 200-300ms | ease |
| Page transitions | 300-400ms | ease-in-out |
| Scroll reveals | 500-600ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hero animations | 800-1000ms | ease-out |
| Stagger delay | 100ms | - |

## Page-Specific Animations

### Home Page

#### Hero Slider
```typescript
// Hero slider with crossfade and scale
const heroVariants = {
  enter: { opacity: 0, scale: 1.05 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 }
};

// Text reveal animation
const textReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 + 0.3, duration: 0.6 }
  })
};
```

#### Services Grid
```typescript
// Staggered card reveal
<StaggerContainer staggerDelay={0.15}>
  {services.map((service, index) => (
    <StaggerItem key={service.id}>
      <ServiceCard service={service} />
    </StaggerItem>
  ))}
</StaggerContainer>
```

#### Process Steps
```typescript
// Horizontal line drawing + step reveal
const lineVariants = {
  hidden: { scaleX: 0 },
  visible: { 
    scaleX: 1,
    transition: { duration: 1, ease: "easeInOut" }
  }
};

const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2 + 0.5, duration: 0.5 }
  })
};
```

### Service Detail Page

#### Image Gallery
```typescript
// Thumbnail click animation
<motion.div
  layoutId={`service-image-${selectedImage}`}
  transition={{ duration: 0.3 }}
>
  <Image src={selectedImage} />
</motion.div>
```

### Machines Page

#### Card Hover
```typescript
<motion.div
  whileHover={{ 
    y: -8,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
  }}
  transition={{ duration: 0.3 }}
>
  <MachineCard machine={machine} />
</motion.div>
```

### Contact Page

#### Form Field Focus
```typescript
const inputVariants = {
  focus: { 
    scale: 1.02,
    boxShadow: "0 0 0 3px rgba(224, 70, 34, 0.2)"
  }
};

<motion.input
  whileFocus="focus"
  variants={inputVariants}
/>
```

## Accessibility

### Reduced Motion Support
```typescript
// hooks/useReducedMotion.ts
import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
}
```

### Animation Component with Reduced Motion
```typescript
// components/animations/AccessibleMotion.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AccessibleMotionProps {
  children: ReactNode;
  animation: object;
  className?: string;
}

export function AccessibleMotion({ 
  children, 
  animation,
  className 
}: AccessibleMotionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div {...animation} className={className}>
      {children}
    </motion.div>
  );
}
```

## Performance Considerations

1. **Use `transform` and `opacity`** - These properties don't trigger layout recalculations
2. **Add `will-change` sparingly** - Only on elements that will actually animate
3. **Use `useInView` with `once: true`** - Stop observing after animation completes
4. **Implement `layoutId` carefully** - Can be expensive on complex layouts
5. **Test on low-end devices** - Ensure animations don't cause jank

## Animation Checklist

- [ ] All animations respect `prefers-reduced-motion`
- [ ] Animations enhance UX without being distracting
- [ ] Timing is consistent across the application
- [ ] Performance is tested on mobile devices
- [ ] No layout shifts caused by animations
- [ ] Loading states are handled gracefully
