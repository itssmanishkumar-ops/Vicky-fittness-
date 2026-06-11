export type TabId = 'home' | 'about' | 'programs' | 'experts' | 'gallery' | 'contact';

export interface Program {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  image: string;
}

export interface Coach {
  name: string;
  role: string;
  tagline: string;
  experience: string;
  specialties: string[];
  bio: string;
  image: string;
  iconSet: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  duration: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface MembershipPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
  linkText: string;
}
