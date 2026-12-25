import type { SliderItem } from '../utils/sliderHelpers';

export const AGENCY_NAME = 'Kolvex Studio';
export const ADMIN_EMAIL = 'dharmeshkumar009567@gmail.com';
export const CONTACT_PHONE_DISPLAY = '+91 7973520937';
export const WHATSAPP_NUMBER = '917973520937';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const URGENT_DELIVERY_BASE_CHARGE = 250;
export const URGENT_DELIVERY_BASE_LABEL = '₹250';

export type DeliveryMode = 'normal' | 'urgent';
export type PackageName = 'Essential' | 'Signature' | 'Bespoke Custom';

export interface TrustPillar {
  id: string;
  label: string;
  detail: string;
  iconKey: 'shield-check' | 'clock' | 'message' | 'key-round';
}

export interface PricingPackage {
  id: string;
  name: PackageName;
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
  iconKey: 'shield' | 'clock' | 'key';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
    subtitle: 'Direct communication and thoughtful polish from brief to confirmed launch.',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'pay-after',
    label: 'Pay After Delivery',
    detail: 'No advance payment required',
    iconKey: 'shield-check',
  },
  {
    id: 'delivery',
    label: '3-Day Normal Delivery',
    detail: 'Urgent priority starts at ₹250',
    iconKey: 'clock',
  },
  {
    id: 'sla',
    label: '2-Hour WhatsApp SLA',
    detail: 'Direct response on WhatsApp',
    iconKey: 'message',
  },
  {
    id: 'ownership',
    label: 'Full Ownership Transfer',
    detail: 'Site, code & domain after payment',
    iconKey: 'key-round',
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
    deliveryLabel: 'Normal: 3 days',
    features: [
      'Clean single-page responsive website',
      'Mobile & tablet optimized',
      'Direct WhatsApp & Call integration',
      'Basic contact/inquiry form',
      'Normal delivery: 3 days (urgent option available)',
      '1 revision round',
      'No advance — full payment on delivery',
      'Website, source code & access transferred after payment',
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
    deliveryLabel: 'Normal: 3 days',
    isPopular: true,
    features: [
      'Up to 5 structured pages/sections',
      'Premium curated Deep Plum & Pearl aesthetics',
      'High-converting modern UI features & smooth animations',
      'SEO-ready clean structure',
      'WhatsApp + Social + Lead Form integration',
      'Normal delivery: 3 days (urgent option available)',
      '3 revision rounds',
      'Full payment on delivery + ownership transfer',
    ],
  },
  {
    id: 'custom',
    name: 'Bespoke Custom',
    price: 10000,
    priceLabel: '₹10,000',
    bestFor: 'Best for full custom requirements & advanced features',
    buttonLabel: 'Select Custom Pack',
    deliveryLabel: 'Normal: 3 days',
    features: [
      '100% custom design built exactly to client specifications',
      'Add custom features as requested (booking, login/Sign-In UI, calculators, custom forms, dashboards, etc.)',
      'Bespoke brand colour system & micro-interactions',
      'Performance & speed optimization',
      'Priority 2-hour WhatsApp support & consultation',
      'Normal delivery: 3 days (urgent option available)',
      'Unlimited minor revisions',
      'Full payment on delivery + source code & domain transfer',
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
    feature: 'Design System',
    essential: 'Clean brand-matched palette',
    signature: 'Curated editorial theme',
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
    id: 'delivery',
    feature: 'Normal Delivery',
    essential: '3 Days',
    signature: '3 Days',
    custom: '3 Days',
  },
  {
    id: 'urgent',
    feature: 'Urgent Priority Option',
    essential: 'Starts at ₹250 extra*',
    signature: 'Starts at ₹250 extra*',
    custom: 'Starts at ₹250 extra*',
  },
  {
    id: 'payment',
    feature: 'Payment & Handover',
    essential: 'Pay on delivery + full transfer',
    signature: 'Pay on delivery + full transfer',
    custom: 'Pay on delivery + full transfer',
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
    title: 'Zero Advance · Pay on Delivery',
    description:
      'Review your completed website before paying a single rupee. Full payment is collected only on delivery.',
    iconKey: 'shield',
  },
  {
    id: 'turnaround',
    title: '3-Day Normal or Priority Urgent',
    description:
      'Normal websites are delivered in 3 days. Need priority scheduling? Urgent Delivery starts at ₹250 extra once timeline is confirmed.',
    iconKey: 'clock',
  },
  {
    id: 'ownership',
    title: 'Complete Ownership Transfer',
    description:
      'After full payment, we transfer your website, source code, domain, and agreed ownership/access cleanly to you.',
    iconKey: 'key',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pay',
    question: 'When do I need to pay?',
    answer:
      'No advance payment is required. Full payment is made only on delivery after you review your website.',
  },
  {
    id: 'faq-ownership',
    question: 'Do I receive full ownership and source code?',
    answer:
      'Yes. Once full payment is completed, we transfer the website, source code, domain, and all agreed ownership/access to you.',
  },
  {
    id: 'faq-speed',
    question: 'How does Normal vs Urgent Website Delivery work?',
    answer:
      'Normal website delivery takes 3 days. Urgent Delivery is a priority service with an extra charge starting at ₹250. The final urgent charge depends on your project requirements, and the exact delivery time is confirmed before accepting the urgent order.',
  },
  {
    id: 'faq-reviews',
    question: 'Who can submit a review on Kolvex Studio?',
    answer:
      'Only verified customers with a completed project registered by our team can submit one review per project. All submissions are moderated and only approved reviews appear publicly.',
  },
  {
    id: 'faq-whatsapp',
    question: 'How quickly do you reply on WhatsApp?',
    answer: 'Within 2 hours on +91 7973520937.',
  },
];
