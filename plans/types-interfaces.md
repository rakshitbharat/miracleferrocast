# TypeScript Interfaces & Types

## Core Types

```typescript
// types/index.ts

// ============================================
// Common Types
// ============================================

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

// ============================================
// Navigation Types
// ============================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// ============================================
// Company Types
// ============================================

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

## Service Types

```typescript
// types/service.ts

import { ImageType, SEOType } from './index';

// ============================================
// Service Types
// ============================================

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

## Machine Types

```typescript
// types/machine.ts

import { ImageType } from './index';

// ============================================
// Machine Types
// ============================================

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

## Blog Types

```typescript
// types/blog.ts

import { ImageType, SEOType } from './index';

// ============================================
// Blog Types
// ============================================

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

## Contact Types

```typescript
// types/contact.ts

// ============================================
// Contact Types
// ============================================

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
  coordinates?: {
    lat: number;
    lng: number;
  };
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

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}
```

## Component Prop Types

```typescript
// types/components.ts

import { ReactNode } from 'react';

// ============================================
// Animation Component Props
// ============================================

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export interface SlideInProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
}

export interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

// ============================================
// UI Component Props
// ============================================

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

export interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export interface InputProps {
  type?: 'text' | 'email' | 'tel' | 'password';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  className?: string;
}

export interface TextareaProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  rows?: number;
  className?: string;
}
```

## Data Export Index

```typescript
// types/index.ts - Complete exports

export * from './service';
export * from './machine';
export * from './blog';
export * from './contact';
export * from './components';

// Re-export commonly used types
export type {
  ImageType,
  SEOType,
  NavItem,
  CompanyInfo,
  Milestone,
  CompanyStats,
} from './common';
```
