
import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethereal Bloom',
    price: 15000,
    description: 'A soft, airy floral scent that feels like a morning garden in spring.',
    category: Category.PERFUME,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    notes: ['Jasmine', 'White Tea', 'Pear']
  },
  {
    id: '2',
    name: 'Midnight Oud',
    price: 18000,
    description: 'Deep, mysterious undiluted oil with warm woody undertones.',
    category: Category.OIL,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    notes: ['Oud', 'Saffron', 'Amber']
  },
  {
    id: '3',
    name: 'Velvet Musk',
    price: 12000,
    description: 'A close-to-skin scent that radiates warmth and comfort.',
    category: Category.OIL,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
    notes: ['White Musk', 'Vanilla Bean', 'Sandalwood']
  },
  {
    id: '4',
    name: 'Sun-Kissed Petals',
    price: 14500,
    description: 'Bright citrus notes blending perfectly with soft rose petals.',
    category: Category.PERFUME,
    image: 'https://images.unsplash.com/photo-1616948055600-8f94cb97b020?auto=format&fit=crop&q=80&w=800',
    notes: ['Bergamot', 'Rose', 'Patchouli']
  },
  {
    id: '5',
    name: 'Discovery Set',
    price: 8500,
    description: 'Explore our collection with five signature 5ml testers.',
    category: Category.SAMPLE,
    image: 'https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?auto=format&fit=crop&q=80&w=800',
    notes: ['Assorted Signature Blends']
  },
  {
    id: '6',
    name: 'Noir Essence',
    price: 16500,
    description: 'An intense, smoky alcohol-based perfume for evening elegance.',
    category: Category.PERFUME,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    notes: ['Black Pepper', 'Leather', 'Tobacco']
  },
  {
    id: '7',
    name: 'Golden Amber',
    price: 13000,
    description: 'Rich, honey-like undiluted oil that lingers beautifully.',
    category: Category.OIL,
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=800',
    notes: ['Amber', 'Labdanum', 'Benzoin']
  },
  {
    id: '8',
    name: 'Morning Dew',
    price: 14000,
    description: 'Crisp, green and revitalizing scent for the early riser.',
    category: Category.PERFUME,
    image: 'https://images.unsplash.com/photo-1563170351-be39c88e27c9?auto=format&fit=crop&q=80&w=800',
    notes: ['Green Apple', 'Lily of the Valley', 'Cedar']
  }
];

export const BRAND_INFO = {
  name: "Bloomhaus Perfumery",
  tagline: "Scent that feels like home.",
  ceo: "Nwajagu, Awele Chiagozikam",
  whatsapp: "+2348062760572",
  whatsappLink: "https://wa.me/2348062760572",
  instagram: "https://www.instagram.com/bloomhaus_perfumery?igsh=ZGhkeW83NWltOHo5&utm_source=qr",
  tiktok: "https://www.tiktok.com/@bloomhaus_perfumery?_r=1&_t=ZS-93QrS3pVlSr",
  email: "bloomhausperfumery@gmail.com"
};
