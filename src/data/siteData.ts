export const BRAND = {
  name: 'RETRO REVIVAL',
  tagline: 'Timeless Luxury Wear',
  line: 'Not every logo deserves to be printed.',
  whatsappRaw: '919213411787',
  whatsappDisplay: '+91 92134 11787',
  instagram: 'https://www.instagram.com/retro.__revival/',
  instagramHandle: '@retro.__revival',
  catalogue: 'https://www.instagram.com/retrorevival.catlog/',
  catalogueHandle: '@retrorevival.catlog',
  address: ['305, Hill Town Landmark, opp. Dash Khaman', 'Nikol, Ahmedabad, Gujarat 382350'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Hill+Town+Landmark+Nikol+Ahmedabad+382350',
  hours: 'Mon – Sat · 10:30 AM – 8:00 PM IST',
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export interface StudioReel {
  id: string;
  title: string;
  shortTitle: string;
  note: string;
  tag: 'Intro' | 'Challenge' | 'Process' | 'Custom' | 'Corporate' | 'Design';
  views?: string;
  src: string;
  poster: string;
  igCode: string;
}

/**
 * 7 REAL reels from @retro.__revival played locally as chromeless MP4s
 * (zero Instagram white box / likes bar / comment chrome).
 */
export const STUDIO_REELS: StudioReel[] = [
  {
    id: 'day-35-studio',
    title: 'Inside Our HSW 5G Studio — Day 35/40',
    shortTitle: 'Day 35 Studio',
    note: '22 new orders stitched on our 12-needle head in Nikol, Ahmedabad. Challenge total crossed ₹3,72,910.',
    tag: 'Intro',
    views: '15.8K+',
    src: '/instagram/reels/day-35-studio.mp4',
    poster: '/instagram/reels/day-35-studio.jpg',
    igCode: 'DguJhX3BCv6',
  },
  {
    id: 'day-19-kingfisher-france',
    title: 'Kingfisher in Green Hoop — 5 Tees to France',
    shortTitle: 'To France · 246K',
    note: '4 fully customised pieces + 1 Bullet signature design packed from Ahmedabad straight to France.',
    tag: 'Custom',
    views: '246K',
    src: '/instagram/reels/day-19-kingfisher-france.mp4',
    poster: '/instagram/reels/day-19-kingfisher-france.jpg',
    igCode: 'DbaQgigH5BT',
  },
  {
    id: 'day-33-dwarkadhish',
    title: 'Dwarkadhish Front & Hindi Calligraphy Back',
    shortTitle: 'Dwarkadhish',
    note: 'Custom temple motif paired with अंत अस्ति प्रारंभ on the back, plus 17 personalised orders.',
    tag: 'Custom',
    views: '24.7K',
    src: '/instagram/reels/day-33-dwarkadhish.mp4',
    poster: '/instagram/reels/day-33-dwarkadhish.jpg',
    igCode: 'DgE84SdhUQo',
  },
  {
    id: 'day-32-corporate-200',
    title: '200 Corporate T-Shirts Bulk Order',
    shortTitle: '200 Team Tees',
    note: 'Company logo embroidery run completed for Gandhinagar & corporate clients across Gujarat.',
    tag: 'Corporate',
    views: '12.3K',
    src: '/instagram/reels/day-32-corporate-200.mp4',
    poster: '/instagram/reels/day-32-corporate-200.jpg',
    igCode: 'DfO3tAUhq8C',
  },
  {
    id: 'bullet-live-stitch',
    title: 'Royal Enfield Bullet — Stitched Live',
    shortTitle: 'Bullet Stitch',
    note: 'Crisp black line-art motorcycle profile sewn straight onto cream French Terry cotton.',
    tag: 'Process',
    views: '12.9K',
    src: '/instagram/reels/bullet-live-stitch.mp4',
    poster: '/instagram/reels/bullet-live-stitch.jpg',
    igCode: 'DWqaS3jiNPe',
  },
  {
    id: 'shreenathji-closeup',
    title: 'Shreenathji Multi-Colour Satin Close-Up',
    shortTitle: 'Shreenathji',
    note: 'Dense multi-colour embroidery under the HSW 5G presser feet inside our signature green hoop.',
    tag: 'Process',
    views: '8,870',
    src: '/instagram/reels/shreenathji-closeup.mp4',
    poster: '/instagram/reels/shreenathji-closeup.jpg',
    igCode: 'DcvOwU8HwPN',
  },
  {
    id: 'jai-shree-ram',
    title: 'Jai Shree Ram — Peacock Feather Emblem',
    shortTitle: 'Jai Shree Ram',
    note: 'Clean black Devanagari राम arrow inside a solar circle with twin teal and gold peacock feathers.',
    tag: 'Design',
    views: '10.6K',
    src: '/instagram/reels/jai-shree-ram.mp4',
    poster: '/instagram/reels/jai-shree-ram.jpg',
    igCode: 'DeYzGoAoDYJ',
  },
];

export type CollectionCategory =
  | 'All'
  | 'Wildlife'
  | 'Devotional'
  | 'Rider & Street'
  | 'Nature';

export interface DesignCollection {
  id: string;
  name: string;
  garment: string;
  category: Exclude<CollectionCategory, 'All'>;
  placement: string;
  summary: string;
  igPostCode: string;
  slides: string[];
  featured?: boolean;
}

const makeSlides = (slug: string, count = 5) =>
  Array.from({ length: count }, (_, i) => `/instagram/posts/${slug}/slide-${i + 1}.jpg`);

/**
 * 11 REAL 5-slide original carousel posts from @retrorevival.catlog (55 real photos).
 */
export const DESIGN_COLLECTIONS: DesignCollection[] = [
  {
    id: 'the-king',
    name: 'The King',
    garment: 'Black Oversized Tee',
    category: 'Wildlife',
    placement: 'Lower Back Lion',
    summary: 'Golden-brown realistic lion portrait embroidered across the lower back.',
    igPostCode: 'DgR-4kaiBEf',
    slides: makeSlides('the-king', 5),
    featured: true,
  },
  {
    id: 'the-royal-legacy',
    name: 'The Royal Legacy',
    garment: 'Black Oversized Tee',
    category: 'Rider & Street',
    placement: 'Center Chest Bullet',
    summary: 'Classic vintage Bullet motorcycle stitched in crisp white thread.',
    igPostCode: 'DgR6K-llT-z',
    slides: makeSlides('the-royal-legacy', 5),
    featured: true,
  },
  {
    id: 'shree-krishna-eyes',
    name: 'Shree Krishna Eyes',
    garment: 'White Oversized Tee',
    category: 'Devotional',
    placement: 'Center Chest Frame',
    summary: 'Lord Krishna’s serene eyes with tilak and peacock feather extending past the frame.',
    igPostCode: 'DgR06HPle0h',
    slides: makeSlides('shree-krishna-eyes', 5),
    featured: true,
  },
  {
    id: 'the-mountains',
    name: 'The Mountains',
    garment: 'Cream Oversized Tee',
    category: 'Nature',
    placement: 'Wide Chest Range',
    summary: 'Black line-art alpine mountain peaks and pine treeline on warm cream French Terry.',
    igPostCode: 'DgRonLICAAC',
    slides: makeSlides('the-mountains', 5),
    featured: true,
  },
  {
    id: 'the-rising-waves',
    name: 'The Rising Waves',
    garment: 'Black Oversized Tee',
    category: 'Rider & Street',
    placement: 'Center Chest Wave',
    summary: 'Hokusai-inspired blue, white and slate ocean wave crest in dense fill stitch.',
    igPostCode: 'DgR4oCdiDPz',
    slides: makeSlides('the-rising-waves', 5),
  },
  {
    id: 'the-element-of-life',
    name: 'The Element Of Life',
    garment: 'White Oversized Tee',
    category: 'Nature',
    placement: 'Vertical Chest Stack',
    summary: 'Mountain diamond, pine triangle and ocean wave oval stacked in monochrome thread.',
    igPostCode: 'DgR2_K-FQra',
    slides: makeSlides('the-element-of-life', 5),
  },
  {
    id: 'white-lion',
    name: 'White Lion',
    garment: 'Black Oversized Tee',
    category: 'Wildlife',
    placement: 'Lower Back Profile',
    summary: 'Minimalist white outline lion profile embroidered sharply on matte black.',
    igPostCode: 'DgR-mgXiHc5',
    slides: makeSlides('white-lion', 5),
  },
  {
    id: 'peace-in-nature',
    name: 'Peace In Nature',
    garment: 'Cream Oversized Tee',
    category: 'Nature',
    placement: 'Wide Chest Forest',
    summary: 'Quiet pine forest and mountain range embroidery across relaxed cream cotton.',
    igPostCode: 'DgRpJBeiAn_',
    slides: makeSlides('peace-in-nature', 5),
  },
  {
    id: 'sky-king',
    name: 'Sky King',
    garment: 'Oversized Tee',
    category: 'Wildlife',
    placement: 'Center / Back Eagle',
    summary: 'Detailed eagle-in-flight embroidery engineered for maximum wing texture.',
    igPostCode: 'DgR9NyziH4j',
    slides: makeSlides('sky-king', 5),
  },
  {
    id: 'the-panther',
    name: 'The Panther',
    garment: 'Oversized Tee',
    category: 'Wildlife',
    placement: 'Statement Back / Chest',
    summary: 'Stealthy wildlife panther embroidery crafted in high-density thread.',
    igPostCode: 'DgR8feAiKCl',
    slides: makeSlides('the-panther', 5),
  },
  {
    id: 'the-legacy-rider',
    name: 'The Legacy Rider',
    garment: 'Oversized Tee',
    category: 'Rider & Street',
    placement: 'Center Chest',
    summary: 'Heritage horseman silhouette embroidery stitched directly into cotton.',
    igPostCode: 'DgR3rSVlQSV',
    slides: makeSlides('the-legacy-rider', 5),
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How do I order a shirt, tee or custom piece?',
    a: 'Tap the green WhatsApp button on any design card or message +91 92134 11787 with your size, design name and PIN code. You can also visit our Nikol, Ahmedabad studio directly.',
  },
  {
    q: 'What is the active bundle offer?',
    a: 'Pinned on our reels: Buy 2 Get 15% Off, Buy 3 Get 1 Free. Confirm active offer availability when placing your order on WhatsApp.',
  },
  {
    q: 'Do you ship all over India and abroad?',
    a: 'Yes — Pan-India delivery across every state, plus completed international orders to France, Germany and London.',
  },
  {
    q: 'Can you embroider my company logo or Hindi name?',
    a: 'Yes. Send your logo or text (like अंत अस्ति प्रारंभ). We digitise it into a .DST stitch file first and run samples for both 1-piece gifts and 200+ corporate orders.',
  },
  {
    q: 'How do I wash machine-embroidered apparel?',
    a: 'Turn inside-out before a gentle cold wash, avoid bleach over threadwork, and steam or iron from the inside.',
  },
];
