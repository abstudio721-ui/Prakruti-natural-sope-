import { SoapItem } from '../types';

export const SOAPS_DATA: SoapItem[] = [
  {
    id: 'neem-soap',
    name: 'Neem Soap',
    tagline: 'Purifying & Antibacterial',
    price: 150,
    image: 'https://images.unsplash.com/photo-1608248597359-9d7b407b032d?auto=format&fit=crop&q=80&w=800',
    description: 'Infused with pure cold-pressed neem oil and crushed neem leaves. Deeply cleanses and protects against skin impurities while restoring natural balance.',
    ingredients: ['Pure Neem Oil', 'Crushed Neem Leaves', 'Coconut Oil', 'Castor Oil', 'Natural Lye'],
    benefits: 'Anti-acne, antibacterial, heals blemishes, and purifies oily or sensitive skin.',
    weight: '100g'
  },
  {
    id: 'aloe-vera-soap',
    name: 'Aloe Vera Soap',
    tagline: 'Soothing & Hydrating',
    price: 150,
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800',
    description: 'Packed with fresh organic aloe vera gel to instantly cool, soothe, and lock in deep moisture for supple, glowing skin all day long.',
    ingredients: ['Fresh Aloe Vera Extract', 'Olive Oil', 'Shea Butter', 'Vitamin E', 'Coconut Oil'],
    benefits: 'Deep hydration, calms sunburn or irritation, promotes smooth skin texture.',
    weight: '100g'
  },
  {
    id: 'rose-soap',
    name: 'Rose Soap',
    tagline: 'Softening & Fragrant',
    price: 180,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800',
    description: 'Crafted with handpicked damask rose petals and rose geranium essential oil for a luxurious, petal-soft cleanse and enchanting aroma.',
    ingredients: ['Damask Rose Petals', 'Rose Geranium Oil', 'Almond Oil', 'Kokum Butter', 'Coconut Oil'],
    benefits: 'Natural toner, gentle exfoliation, relaxes the senses and softens skin.',
    weight: '100g'
  },
  {
    id: 'turmeric-soap',
    name: 'Turmeric Soap',
    tagline: 'Brightening & Healing',
    price: 160,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    description: 'A traditional golden blend of wild turmeric root and organic raw honey to brighten dull skin, even out tone, and impart a radiant glow.',
    ingredients: ['Wild Turmeric Root', 'Organic Raw Honey', 'Cold-Pressed Sesame Oil', 'Coconut Oil'],
    benefits: 'Natural glow, evens skin tone, antimicrobial and antioxidant rich.',
    weight: '100g'
  }
];
