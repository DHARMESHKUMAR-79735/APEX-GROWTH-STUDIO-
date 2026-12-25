import type { SliderItem } from '../utils/sliderHelpers';

export const AGENCY_NAME = 'Kolvex Studio';
export const CONTACT_PHONE_DISPLAY = '+91 7973520937';
export const WHATSAPP_NUMBER = '917973520937';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export interface TrustPillar {
  id: string;
  label: string;
  detail: string;
  iconKey: 'shield-check' | 'clock' | 'message' | 'smartphone';
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  bestFor: string;
  badge?: string;
  buttonLabel: string;
  deliveryLabel: string;
  isPopular?: boolean;
  features: string[];
}

export interface ComparisonRow {
  id: string;
  feature: string;
  essential: string;
  signature: string;
  custom: string;
}

export interface CustomAddon {
  id: string;
  label: string;
  description: string;
}

export interface WhyPillar {
  id: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'clock' | 'sliders';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClientReview {
  id: string;
  name: string;
  business: string;
  rating: number;
  quote: string;
}

export const SHOWCASE_SLIDES: SliderItem[] = [
  {
    id: 'grow-business',
    src: '/assets/aistudio/grow-your-business-concept-tablet-pc-screen-held-businessman-hands-online-top-view-69330829_fa9d0666.jpg',
    alt: 'Businessman holding a tablet displaying Grow Your Business at a desk with a laptop, coffee, and notebook',
    title: 'Built to Grow Your Business',
    subtitle: 'Conversion-focused websites crafted around your brand goals.',
  },
  {
    id: 'grow-company',
    src: '/assets/aistudio/grow-your-company_28f69208.png',
    alt: 'Illustration of a founder looking ahead through a telescope standing on rising growth arrows',
    title: 'Strategic Digital Presence',
    subtitle: 'Clear positioning that helps ambitious businesses scale with confidence.',
  },
  {
    id: 'website-design',
    src: '/assets/aistudio/Website-Design_87030d89.jpg',
    alt: 'Flat-lay desk displaying responsive website layouts across laptop, desktop monitor, smartphone, and tablet',
    title: 'Responsive Across Every Screen',
    subtitle: 'Sharp, balanced layouts engineered for desktop, tablet, and mobile.',
  },
  {
    id: 'b2b-growth',
    src: '/assets/aistudio/Essential-B2B-Marketing-Strategies-To-Grow-Your-Business_64e719f6.png',
    alt: 'Hand watering a growing plant shaped like an upward arrow representing sustainable business growth',
    title: 'Sustainable Brand Growth',
    subtitle: 'Fast, SEO-ready architecture designed to turn visitors into inquiries.',
  },
  {
    id: 'mobile-ux',
    src: '/assets/aistudio/Mobile-UX-website-design_scyther5_Getty-Images_BDC_f75ec046.png',
    alt: 'Design team collaborating on mobile UX wireframes and interface layouts using a smartphone and laptop',
    title: 'Mobile UX & Collaborative Craft',
    subtitle: 'Direct communication and thoughtful polish from brief to 3-day launch.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rahul-verma',
    name: 'Rahul Verma',
    business: 'Verma Motors',
    rating: 5,
    quote:
      'Sabse badi baat thi ki inhone advance nahi maanga. Maine ₹5,000 wala Signature pack liya, premium colour theme aur smooth design 3 din ke andar mil gaya. WhatsApp par har sawal ka reply 1–2 ghante mein aa raha tha.',
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    business: 'Glow Studio',
    rating: 5,
    quote:
      'Mujhe apne salon ke liye ek clean aur fast website chahiye thi. ₹3,000 pack mein itna professional look aur direct WhatsApp booking button milega, maine socha nahi tha. Delivery ke baad hi payment kiya—bilkul tension-free experience.',
  },
  {
    id: 'amanpreet-singh',
    name: 'Amanpreet Singh',
    business: 'Singh Builders',
    rating: 5,
    quote:
      'Humne ₹10,000 wala Bespoke Custom pack choose kiya tha kyunki humein custom inquiry form aur project calculator chahiye tha. Jaisa bataya tha bilkul waisa hi banakar diya, aur 3 din mein ready kar diya. Highly recommended!',
  },
  {
    id: 'neha-kapoor',
    name: 'Neha Kapoor',
    business: 'Kapoor Boutique',
    rating: 5,
    quote:
      'Kolvex Studio ka kaam bahut neat aur minimal hai. Koi faltu delay nahi, seedha point-to-point kaam aur 2 ghante se pehle WhatsApp par support mil jaata hai. Ab clients ko website link bhejne mein bahut confidence aata hai.',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'pay-after',
    label: 'Pay After Delivery',
    detail: 'Zero advance required',
    iconKey: 'shield-check',
  },
  {
    id: 'delivery',
    label: '3-Day Delivery',
    detail: 'Guaranteed launch window',
    iconKey: 'clock',
  },
  {
    id: 'sla',
    label: '2-Hour WhatsApp SLA',
    detail: 'Under 2 hrs reply time',
    iconKey: 'message',
  },
  {
    id: 'mobile',
    label: '100% Mobile Optimized',
    detail: 'Sharp on every viewport',
    iconKey: 'smartphone',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 3000,
    priceLabel: '₹3,000',
    bestFor: 'Best for quick online presence & local businesses',
    buttonLabel: 'Select Essential',
    deliveryLabel: 'Delivered within 3 days',
    features: [
      'Clean single-page responsive website',
      'Mobile & tablet optimized',
      'Direct WhatsApp & Call integration',
      'Basic contact/inquiry form',
      'Delivered within 3 days',
      '1 revision round',
      'Payment after delivery',
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 5000,
    priceLabel: '₹5,000',
    bestFor: 'Best for growing brands that want a refined look',
    badge: 'MOST POPULAR',
    buttonLabel: 'Select Signature',
    deliveryLabel: 'Delivered within 3 days',
    isPopular: true,
    features: [
      'Up to 5 structured pages/sections',
      'Premium curated colour themes & typography',
      'High-converting modern UI features & smooth animations',
      'SEO-ready clean structure',
      'WhatsApp + Social + Lead Form integration',
      'Delivered within 3 days',
      '3 revision rounds',
      'Payment after delivery',
    ],
  },
  {
    id: 'custom',
    name: 'Bespoke Custom',
    price: 10000,
    priceLabel: '₹10,000',
    bestFor: 'Best for full custom requirements & advanced features',
    buttonLabel: 'Select Custom Pack',
    deliveryLabel: 'Delivered within 3 days',
    features: [
      '100% custom design built exactly to client specifications',
      'Add custom features as requested (booking, login/Sign-In UI, calculators, custom forms, dashboards, etc.)',
      'Luxury colour system & micro-interactions',
      'Performance & speed optimization',
      'Priority 2-hour WhatsApp support & consultation',
      'Delivered within 3 days',
      'Unlimited minor revisions',
      'Payment after delivery',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'pages',
    feature: 'Pages / Scope',
    essential: 'Single-page responsive site',
    signature: 'Up to 5 structured pages / sections',
    custom: '100% custom multi-page scope',
  },
  {
    id: 'colours',
    feature: 'Colour System',
    essential: 'Clean brand-matched palette',
    signature: 'Premium curated luxury themes',
    custom: 'Bespoke colour system & tokens',
  },
  {
    id: 'features',
    feature: 'Custom Features',
    essential: 'WhatsApp, Call & basic form',
    signature: 'Animations, SEO & lead integrations',
    custom: 'Booking, login UI, calculators, dashboards',
  },
  {
    id: 'revisions',
    feature: 'Revisions',
    essential: '1 revision round',
    signature: '3 revision rounds',
    custom: 'Unlimited minor revisions',
  },
  {
    id: 'whatsapp',
    feature: 'WhatsApp Priority',
    essential: 'Under 2 hours SLA',
    signature: 'Under 2 hours SLA',
    custom: 'Priority consultation (< 2 hrs)',
  },
  {
    id: 'payment',
    feature: 'Payment Terms',
    essential: 'Pay After Delivery',
    signature: 'Pay After Delivery',
    custom: 'Pay After Delivery',
  },
  {
    id: 'delivery',
    feature: 'Delivery Time',
    essential: '3 Days',
    signature: '3 Days',
    custom: '3 Days',
  },
];

export const CUSTOM_ADDONS: CustomAddon[] = [
  {
    id: 'booking-form',
    label: 'Booking Form',
    description: 'Appointment dates, time slots, and WhatsApp confirmation.',
  },
  {
    id: 'client-portal',
    label: 'Sign-In / Client Portal UI',
    description: 'Clean login/signup flows with client account view.',
  },
  {
    id: 'price-calculator',
    label: 'Price Calculator',
    description: 'Interactive instant quote estimator for your services.',
  },
  {
    id: 'custom-inquiry',
    label: 'Custom Inquiry Flow',
    description: 'Multi-step guided lead form capturing exact requirements.',
  },
  {
    id: 'multi-section',
    label: 'Multi-section Landing',
    description: 'Structured high-converting narrative across dedicated sections.',
  },
  {
    id: 'admin-dashboard',
    label: 'Admin / Dashboard UI',
    description: 'Sleek management layout for records, status, and metrics.',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: 'pay-after',
    title: 'Pay After Delivery',
    description:
      'Zero upfront risk—review your completed site first, then pay.',
    iconKey: 'shield',
  },
  {
    id: 'turnaround',
    title: '3-Day Turnaround & 2-Hour SLA',
    description:
      'Fast execution and guaranteed WhatsApp replies under 2 hours on +91 7973520937.',
    iconKey: 'clock',
  },
  {
    id: 'built-your-way',
    title: 'Built Your Way',
    description:
      'From curated colour palettes in ₹5,000 to full custom features in ₹10,000, every detail matches your vision.',
    iconKey: 'sliders',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pay',
    question: 'When do I need to pay?',
    answer: 'After your website is delivered and approved.',
  },
  {
    id: 'faq-speed',
    question: 'How fast will I receive my website?',
    answer: 'Delivered within 3 days of confirming requirements.',
  },
  {
    id: 'faq-whatsapp',
    question: 'How quickly do you reply on WhatsApp?',
    answer: 'Within 2 hours on +91 7973520937.',
  },
  {
    id: 'faq-custom',
    question: 'Can I request custom features in the ₹10,000 pack?',
    answer: 'Yes, it is 100% custom-built with the features you need.',
  },
  {
    id: 'faq-colours',
    question: 'Are premium colours included in the ₹5,000 pack?',
    answer: 'Yes, you get curated luxury colour themes and modern features.',
  },
];
