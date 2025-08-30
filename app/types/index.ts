// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Navigation {
  main: NavItem[];
  footer: NavItem[];
}

// Hero Section Types
export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary: {
    text: string;
    href: string;
  };
  image?: string;
}

// About Section Types
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export interface CompanyInfo {
  name: string;
  founded: string;
  mission: string;
  vision: string;
  values: string[];
  team: TeamMember[];
}

// Services/Products Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
  cta: {
    text: string;
    href: string;
  };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
  category: string;
  price?: string;
  cta: {
    text: string;
    href: string;
  };
}

// Case Studies/Portfolio Types
export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  category: string;
  technologies: string[];
  date: string;
}

// Testimonials Types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image?: string;
  rating: number;
}

// Client/Partner Types
export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  website?: string;
}

export interface ClientTestimonial {
  id: string;
  clientId: string;
  author: string;
  position: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    image: string;
  };
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  image?: string;
  readTime: number;
  isFeatured?: boolean;
}

// Contact Types
export interface ContactInfo {
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  social: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    instagram?: string;
  };
}

// Career Types
export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  salary?: string;
  postedAt: string;
  isActive: boolean;
}

// SEO Types
export interface SEOData {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url: string;
  type?: 'website' | 'article' | 'product';
}

// Form Types
export interface ContactForm {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  subject: string;
}

// Animation Types
export interface AnimationProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  type?: 'fade' | 'slide' | 'scale' | 'rotate';
}

// Common UI Types
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}
