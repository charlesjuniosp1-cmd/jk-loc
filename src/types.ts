export interface ToyItem {
  id: string;
  name: string;
  category: 'inflavel' | 'pula-pula' | 'piscina' | 'futebol-sabao' | 'combo';
  shortDesc: string;
  recommendedAge: string;
  dimensions: string;
  highlights: string[];
  imageUrl: string;
  tag?: string;
  isPopular?: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'inflaveis' | 'pula-pula' | 'futebol-sabao' | 'piscina' | 'festas';
  imageUrl: string;
  alt: string;
  description: string;
}

export interface Differentiator {
  id: string;
  iconName: string;
  title: string;
  description: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  neighborhood: string;
  childAge: string;
  comment: string;
  rating: number;
  event: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
