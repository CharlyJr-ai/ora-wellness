import type {
  NavLink,
  Service,
  Membership,
  MenuItem,
  MenuCategory,
  ClassSchedule,
  Testimonial,
  GalleryItem,
  TeamMember,
  StatItem,
  FaqItem,
  SiteSettings,
} from '@/types'

// ==================== SITE SETTINGS ====================

export const SITE_SETTINGS: SiteSettings = {
  siteName: 'ORA Wellness',
  tagline: 'L\'art du bien-être à Douala',
  taglineEn: 'The art of wellness in Douala',
  address: 'Rue Njo-Njo, Bonapriso, Douala, Cameroun',
  phone: '+237 6XX XXX XXX',
  whatsapp: '+237600000000',
  email: 'contact@ora-wellness.cm',
  instagram: 'ora.cameroon',
  tiktok: 'ora.cameroon',
  openingHours: {
    gym: {
      weekdays: '06h00 – 22h00',
      saturday: '07h00 – 20h00',
      sunday: '08h00 – 18h00',
    },
    spa: {
      weekdays: '09h00 – 21h00',
      saturday: '09h00 – 21h00',
      sunday: '10h00 – 18h00',
    },
    pilates: {
      weekdays: '07h00 – 20h00',
      saturday: '08h00 – 17h00',
      sunday: 'Fermé',
    },
    cafe: {
      weekdays: '07h00 – 23h00',
      saturday: '07h00 – 00h00',
      sunday: '09h00 – 22h00',
    },
  },
}

// ==================== NAVIGATION ====================

export const NAV_LINKS: NavLink[] = [
  { label: 'Gym', labelFr: 'Gym', href: '/gym' },
  { label: 'Spa', labelFr: 'Spa', href: '/spa' },
  { label: 'Pilates', labelFr: 'Pilates', href: '/pilates' },
  { label: 'Café', labelFr: 'Café', href: '/cafe' },
  { label: 'Abonnements', labelFr: 'Abonnements', href: '/memberships' },
]

export const FOOTER_SERVICES: NavLink[] = [
  { label: 'Gym', labelFr: 'Gym', href: '/gym' },
  { label: 'Spa', labelFr: 'Spa', href: '/spa' },
  { label: 'Pilates', labelFr: 'Pilates', href: '/pilates' },
  { label: 'Café & Bar', labelFr: 'Café & Bar', href: '/cafe' },
  { label: 'Menu', labelFr: 'Menu', href: '/cafe/menu' },
]

export const FOOTER_PAGES: NavLink[] = [
  { label: 'À Propos', labelFr: 'À Propos', href: '/about' },
  { label: 'Galerie', labelFr: 'Galerie', href: '/gallery' },
  { label: 'Réserver', labelFr: 'Réserver', href: '/book' },
  { label: 'Abonnements', labelFr: 'Abonnements', href: '/memberships' },
  { label: 'Contact', labelFr: 'Contact', href: '/contact' },
]

export const FOOTER_LEGAL: NavLink[] = [
  { label: 'CGV', labelFr: 'CGV', href: '/legal/cgv' },
  { label: 'Politique de Confidentialité', labelFr: 'Politique de Confidentialité', href: '/legal/privacy' },
  { label: 'Mentions Légales', labelFr: 'Mentions Légales', href: '/legal/mentions' },
]

// ==================== SERVICES ====================

export const SERVICES: Service[] = [
  {
    id: 'gym-strength',
    slug: 'strength-training',
    name: 'Musculation & Cardio',
    nameEn: 'Strength Training',
    category: 'gym',
    description: 'Espace de musculation et cardio haut de gamme avec équipements dernière génération. Coachs certifiés disponibles pour personnaliser votre entraînement.',
    shortDescription: 'Équipements premium, coachs certifiés',
    price: 50000,
    priceUnit: 'month',
    featured: true,
    available: true,
  },
  {
    id: 'gym-coaching',
    slug: 'personal-coaching',
    name: 'Coaching Personnalisé',
    nameEn: 'Personal Coaching',
    category: 'gym',
    description: 'Sessions individuelles avec un coach certifié pour atteindre vos objectifs rapidement et efficacement.',
    shortDescription: 'Programme sur mesure, résultats garantis',
    price: 35000,
    priceUnit: 'session',
    featured: false,
    available: true,
  },
  {
    id: 'spa-massage',
    slug: 'massage-relaxant',
    name: 'Massage Relaxant',
    nameEn: 'Relaxing Massage',
    category: 'spa',
    description: 'Massage corps complet aux huiles essentielles africaines. 60 ou 90 minutes de pure détente dans un cadre luxueux.',
    shortDescription: 'Huiles essentielles, détente totale',
    price: 25000,
    priceUnit: 'session',
    duration: 60,
    featured: true,
    available: true,
  },
  {
    id: 'spa-soin-visage',
    slug: 'soin-visage',
    name: 'Soin Visage Premium',
    nameEn: 'Premium Facial',
    category: 'spa',
    description: 'Protocole complet de soin du visage avec produits de luxe. Nettoyage, gommage, masque et modelage.',
    shortDescription: 'Soin complet, éclat garanti',
    price: 30000,
    priceUnit: 'session',
    duration: 75,
    featured: false,
    available: true,
  },
  {
    id: 'spa-hammam',
    slug: 'hammam-rituel',
    name: 'Rituel Hammam',
    nameEn: 'Hammam Ritual',
    category: 'spa',
    description: 'Rituel hammam traditionnel avec gommage au savon noir, gant kessa et enveloppement au ghassoul.',
    shortDescription: 'Rituel traditionnel, peau régénérée',
    price: 35000,
    priceUnit: 'session',
    duration: 90,
    featured: true,
    available: true,
  },
  {
    id: 'spa-corps-complet',
    slug: 'soin-corps-complet',
    name: 'Soin Corps Complet',
    nameEn: 'Full Body Treatment',
    category: 'spa',
    description: 'Expérience spa complète: gommage + enveloppement + massage. La quintessence du soin corps.',
    shortDescription: 'Expérience complète, luxe absolu',
    price: 55000,
    priceUnit: 'session',
    duration: 120,
    featured: true,
    available: true,
  },
  {
    id: 'pilates-mat',
    slug: 'mat-pilates',
    name: 'Mat Pilates',
    nameEn: 'Mat Pilates',
    category: 'pilates',
    description: 'Cours collectifs de pilates sur tapis. Renforcement du core, flexibilité et posture pour tous niveaux.',
    shortDescription: 'Tous niveaux, core & posture',
    price: 15000,
    priceUnit: 'session',
    duration: 55,
    featured: true,
    available: true,
  },
  {
    id: 'pilates-reformer',
    slug: 'reformer-pilates',
    name: 'Reformer Pilates',
    nameEn: 'Reformer Pilates',
    category: 'pilates',
    description: 'Pilates sur machines Reformer pour un travail en profondeur. Cours semi-privés en petit groupe.',
    shortDescription: 'Machine Reformer, résultats profonds',
    price: 25000,
    priceUnit: 'session',
    duration: 55,
    featured: true,
    available: true,
  },
]

// ==================== MEMBERSHIPS ====================

export const MEMBERSHIPS: Membership[] = [
  {
    id: 'essential',
    slug: 'essential',
    name: 'Essential',
    tier: 'essential',
    price: 50000,
    billingPeriod: 'monthly',
    color: '#8A8A8A',
    highlighted: false,
    features: [
      'Accès illimité au Gym',
      'Vestiaires & douches premium',
      'Accès aux cours collectifs (2/semaine)',
      'Application ORA',
      'Évaluation fitness initiale',
      '10% de réduction sur les soins spa',
    ],
    notIncluded: [
      'Cours Pilates Reformer',
      'Sessions coaching personnel',
      'Accès prioritaire aux réservations',
    ],
    cta: 'Commencer',
  },
  {
    id: 'premium',
    slug: 'premium',
    name: 'Premium',
    tier: 'premium',
    price: 80000,
    billingPeriod: 'monthly',
    color: '#C4A355',
    highlighted: true,
    features: [
      'Accès illimité au Gym',
      'Accès illimité aux cours collectifs',
      '4 cours Pilates/mois (Mat ou Reformer)',
      '2 soins spa offerts/trimestre',
      'Coaching personnalisé 2×/mois',
      '15% de réduction sur tous les soins',
      'Accès prioritaire aux réservations',
      'Application ORA Premium',
      'Boisson de bienvenue au Café',
    ],
    notIncluded: [
      'Soins spa illimités',
      'Invitations événements VIP',
    ],
    cta: 'Recommandé',
  },
  {
    id: 'elite',
    slug: 'elite',
    name: 'Elite',
    tier: 'elite',
    price: 120000,
    billingPeriod: 'monthly',
    color: '#2D5A27',
    highlighted: false,
    features: [
      'Accès illimité Gym + Pilates + Cours',
      'Soins spa illimités (1 soin/semaine)',
      'Coaching personnel illimité',
      '20% de réduction sur tous les services',
      'Accès lounge VIP',
      'Invitations événements privés ORA',
      'Invité(e) 1×/mois',
      'Conciergerie bien-être dédiée',
      'Application ORA Elite',
      'Cadeau de bienvenue ORA',
    ],
    cta: 'Devenir Elite',
  },
]

// ==================== MENU CATEGORIES ====================

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'boissons-chaudes', slug: 'boissons-chaudes', name: 'Hot Drinks', nameFr: 'Boissons Chaudes', order: 1 },
  { id: 'smoothies', slug: 'smoothies', name: 'Smoothies & Cold Drinks', nameFr: 'Smoothies & Froids', order: 2 },
  { id: 'petits-dejeuners', slug: 'petits-dejeuners', name: 'Breakfasts', nameFr: 'Petits-Déjeuners', order: 3 },
  { id: 'plats', slug: 'plats', name: 'Main Dishes', nameFr: 'Plats', order: 4 },
  { id: 'snacks', slug: 'snacks', name: 'Snacks & Healthy Bites', nameFr: 'Snacks Healthy', order: 5 },
  { id: 'cocktails', slug: 'cocktails', name: 'Cocktails & Bar', nameFr: 'Cocktails & Bar', order: 6 },
  { id: 'desserts', slug: 'desserts', name: 'Desserts', nameFr: 'Desserts', order: 7 },
]

// ==================== MENU ITEMS ====================

export const MENU_ITEMS: MenuItem[] = [
  // Boissons Chaudes
  { id: 'espresso', name: 'Espresso ORA', nameFr: 'Espresso ORA', description: 'Café d\'Arabica 100% Camerounais, torréfaction artisanale', price: 2000, category: 'Boissons Chaudes', categorySlug: 'boissons-chaudes', tags: ['vegan'], available: true, featured: true },
  { id: 'latte', name: 'ORA Latte', nameFr: 'Latte ORA', description: 'Double espresso, lait moussé, caramel de coco', price: 3500, category: 'Boissons Chaudes', categorySlug: 'boissons-chaudes', tags: ['signature'], available: true, featured: true },
  { id: 'matcha', name: 'Matcha Latte', nameFr: 'Latte Matcha', description: 'Matcha bio du Japon, lait d\'avoine, miel local', price: 4000, category: 'Boissons Chaudes', categorySlug: 'boissons-chaudes', tags: ['vegan', 'signature'], available: true, featured: false },
  { id: 'tisane', name: 'Tisane Wellness', nameFr: 'Tisane Bien-Être', description: 'Mélange de plantes africaines: hibiscus, gingembre, citronnelle', price: 2500, category: 'Boissons Chaudes', categorySlug: 'boissons-chaudes', tags: ['vegan', 'gluten-free'], available: true, featured: false },
  // Smoothies
  { id: 'green-power', name: 'Green Power', nameFr: 'Green Power', description: 'Épinards, banane, lait de coco, spiruline, citron vert', price: 4500, category: 'Smoothies & Froids', categorySlug: 'smoothies', tags: ['vegan', 'gluten-free', 'signature'], available: true, featured: true },
  { id: 'mango-ginger', name: 'Mango Ginger', nameFr: 'Mangue Gingembre', description: 'Mangue locale, gingembre frais, curcuma, orange', price: 4000, category: 'Smoothies & Froids', categorySlug: 'smoothies', tags: ['vegan', 'gluten-free'], available: true, featured: true },
  { id: 'protein-shake', name: 'Protein Shake', nameFr: 'Shake Protéiné', description: 'Banane, beurre de cacahuète, lait d\'amande, protéine vanille', price: 5000, category: 'Smoothies & Froids', categorySlug: 'smoothies', tags: ['gluten-free'], available: true, featured: false },
  // Petits-Déjeuners
  { id: 'acai-bowl', name: 'Açaï Bowl ORA', nameFr: 'Bol Açaï ORA', description: 'Purée d\'açaï, granola maison, fruits de saison, miel', price: 6500, category: 'Petits-Déjeuners', categorySlug: 'petits-dejeuners', tags: ['vegan', 'signature'], available: true, featured: true },
  { id: 'toast-avocat', name: 'Toast Avocat', nameFr: 'Toast Avocat', description: 'Pain de campagne, avocat, œuf poché, fleur de sel, sumac', price: 5500, category: 'Petits-Déjeuners', categorySlug: 'petits-dejeuners', tags: ['vegetarian'], available: true, featured: true },
  { id: 'granola-bowl', name: 'Granola Bowl', nameFr: 'Bol Granola', description: 'Granola maison, yaourt grec, fruits rouges, miel de mangrove', price: 5000, category: 'Petits-Déjeuners', categorySlug: 'petits-dejeuners', tags: ['vegetarian'], available: true, featured: false },
  // Plats
  { id: 'salade-chef', name: 'Salade du Chef', nameFr: 'Salade du Chef', description: 'Quinoa, avocat, poulet grillé, légumes rôtis, vinaigrette citron-miso', price: 9000, category: 'Plats', categorySlug: 'plats', tags: ['gluten-free'], available: true, featured: true },
  { id: 'bowl-fitness', name: 'Fitness Bowl', nameFr: 'Bowl Fitness', description: 'Riz basmati, saumon grillé, brocoli, edamame, sauce teriyaki légère', price: 10000, category: 'Plats', categorySlug: 'plats', tags: ['gluten-free', 'signature'], available: true, featured: true },
  { id: 'wrap-poulet', name: 'Wrap Poulet', nameFr: 'Wrap Poulet Grillé', description: 'Tortilla blé complet, poulet mariné aux herbes, légumes frais, sauce yaourt', price: 7500, category: 'Plats', categorySlug: 'plats', tags: [], available: true, featured: false },
  { id: 'pasta-vegan', name: 'Pasta Verde', nameFr: 'Pâtes Verde', description: 'Pâtes pesto basilic, courgette, tomates confites, amandes grillées', price: 8000, category: 'Plats', categorySlug: 'plats', tags: ['vegan', 'vegetarian'], available: true, featured: false },
  // Snacks
  { id: 'energy-balls', name: 'Energy Balls', nameFr: 'Boules d\'Énergie', description: 'Dattes, noix de cajou, cacao, noix de coco (3 pièces)', price: 3500, category: 'Snacks Healthy', categorySlug: 'snacks', tags: ['vegan', 'gluten-free'], available: true, featured: false },
  { id: 'houmous-legumes', name: 'Houmous & Crudités', nameFr: 'Houmous & Légumes', description: 'Houmous maison, crudités de saison, pain pita grillé', price: 4500, category: 'Snacks Healthy', categorySlug: 'snacks', tags: ['vegan', 'vegetarian'], available: true, featured: false },
  // Cocktails
  { id: 'ora-signature', name: 'ORA Signature', nameFr: 'Cocktail ORA', description: 'Gin artisanal, concombre, citron vert, basilic, eau pétillante', price: 8000, category: 'Cocktails & Bar', categorySlug: 'cocktails', tags: ['signature'], available: true, featured: true },
  { id: 'passion-sunset', name: 'Passion Sunset', nameFr: 'Coucher de Soleil', description: 'Rhum blanc, fruits de la passion, maracuja, gingembre, menthe', price: 8000, category: 'Cocktails & Bar', categorySlug: 'cocktails', tags: ['signature'], available: true, featured: true },
  { id: 'mocktail-zen', name: 'Zen Mocktail', nameFr: 'Mocktail Zen', description: 'Hibiscus, gingembre, miel, citron vert, eau gazeuse (sans alcool)', price: 5500, category: 'Cocktails & Bar', categorySlug: 'cocktails', tags: ['vegan', 'gluten-free'], available: true, featured: false },
  // Desserts
  { id: 'fondant-chocolat', name: 'Fondant Cacao Cameroun', nameFr: 'Fondant Cacao Cameroun', description: 'Fondant au chocolat 70% issu du cacao camerounais, glace vanille', price: 5500, category: 'Desserts', categorySlug: 'desserts', tags: ['vegetarian', 'signature'], available: true, featured: true },
  { id: 'tarte-fruits', name: 'Tarte aux Fruits Tropicaux', nameFr: 'Tarte Fruits Tropicaux', description: 'Pâte sablée, crème pâtissière à la noix de coco, fruits de saison', price: 5000, category: 'Desserts', categorySlug: 'desserts', tags: ['vegetarian'], available: true, featured: false },
]

// ==================== CLASS SCHEDULE ====================

export const CLASS_SCHEDULE: ClassSchedule[] = [
  { id: 'mat-mon-am', className: 'Mat Pilates – Débutant', instructor: 'Aminata K.', dayOfWeek: 1, startTime: '07:30', endTime: '08:25', duration: 55, capacity: 12, level: 'beginner', type: 'mat' },
  { id: 'reformer-mon-am', className: 'Reformer – Intermédiaire', instructor: 'Jean-Paul M.', dayOfWeek: 1, startTime: '09:00', endTime: '09:55', duration: 55, capacity: 6, level: 'intermediate', type: 'reformer' },
  { id: 'barre-tue-am', className: 'Barre Fitness', instructor: 'Sophie N.', dayOfWeek: 2, startTime: '08:00', endTime: '08:55', duration: 55, capacity: 10, level: 'all', type: 'barre' },
  { id: 'mat-tue-pm', className: 'Mat Pilates – Tous Niveaux', instructor: 'Aminata K.', dayOfWeek: 2, startTime: '18:30', endTime: '19:25', duration: 55, capacity: 12, level: 'all', type: 'mat' },
  { id: 'reformer-wed', className: 'Reformer – Avancé', instructor: 'Jean-Paul M.', dayOfWeek: 3, startTime: '10:00', endTime: '10:55', duration: 55, capacity: 6, level: 'advanced', type: 'reformer' },
  { id: 'mat-wed-pm', className: 'Mat Pilates – Intermédiaire', instructor: 'Sophie N.', dayOfWeek: 3, startTime: '17:30', endTime: '18:25', duration: 55, capacity: 12, level: 'intermediate', type: 'mat' },
  { id: 'stretch-thu', className: 'Stretch & Mobilité', instructor: 'Aminata K.', dayOfWeek: 4, startTime: '12:00', endTime: '12:55', duration: 55, capacity: 15, level: 'all', type: 'stretch' },
  { id: 'reformer-thu-pm', className: 'Reformer – Tous Niveaux', instructor: 'Jean-Paul M.', dayOfWeek: 4, startTime: '19:00', endTime: '19:55', duration: 55, capacity: 6, level: 'all', type: 'reformer' },
  { id: 'mat-fri-am', className: 'Mat Pilates – Débutant', instructor: 'Sophie N.', dayOfWeek: 5, startTime: '07:30', endTime: '08:25', duration: 55, capacity: 12, level: 'beginner', type: 'mat' },
  { id: 'barre-fri-pm', className: 'Barre Express (45min)', instructor: 'Aminata K.', dayOfWeek: 5, startTime: '18:00', endTime: '18:45', duration: 45, capacity: 10, level: 'all', type: 'barre' },
  { id: 'mat-sat-am', className: 'Mat Pilates – Flow', instructor: 'Jean-Paul M.', dayOfWeek: 6, startTime: '09:00', endTime: '09:55', duration: 55, capacity: 15, level: 'intermediate', type: 'mat' },
  { id: 'reformer-sat', className: 'Reformer Discovery', instructor: 'Aminata K.', dayOfWeek: 6, startTime: '11:00', endTime: '11:55', duration: 55, capacity: 6, level: 'beginner', type: 'reformer' },
]

// ==================== TESTIMONIALS ====================

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Isabelle M.',
    service: 'Abonnement Premium · Gym & Spa',
    rating: 5,
    quote: 'ORA Wellness a transformé ma routine bien-être. L\'espace gym est impeccable, les équipements sont top et l\'ambiance est tellement apaisante. Je recommande à 100%.',
    date: '2025-08-12',
    verified: true,
  },
  {
    id: 't2',
    name: 'Rodrigue T.',
    service: 'Coaching Personnel',
    rating: 5,
    quote: 'Mon coach à ORA m\'a aidé à atteindre mes objectifs en 3 mois. Programme personnalisé, suivi rigoureux et cadre luxueux. Une expérience unique à Douala.',
    date: '2025-09-03',
    verified: true,
  },
  {
    id: 't3',
    name: 'Christelle F.',
    service: 'Reformer Pilates · Spa',
    rating: 5,
    quote: 'Les cours de Reformer Pilates ont complètement changé ma posture. Les instructeurs sont excellents et le studio est magnifique. L\'ambiance ORA est incomparable.',
    date: '2025-07-28',
    verified: true,
  },
  {
    id: 't4',
    name: 'Ahmed B.',
    service: 'Rituel Hammam · Café',
    rating: 5,
    quote: 'Le rituel hammam est une pure merveille. Un moment de détente absolue après une longue semaine. Et le café ORA est excellent pour se retrouver entre collègues le soir.',
    date: '2025-10-15',
    verified: true,
  },
]

// ==================== STATS ====================

export const STATS: StatItem[] = [
  { value: 500, label: 'Membres', suffix: '+' },
  { value: 20, label: 'Services', suffix: '+' },
  { value: 3, label: 'Années d\'Excellence', suffix: '+' },
  { value: 'Bonapriso', label: 'Douala, Cameroun', isText: true },
]

// ==================== GALLERY ITEMS ====================

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', alt: 'Salle de gym ORA', category: 'gym', gradientFallback: 'linear-gradient(135deg, #141414 0%, #1E1E1E 50%, #2D5A27 100%)', featured: true },
  { id: 'g2', alt: 'Espace cardio', category: 'gym', gradientFallback: 'linear-gradient(135deg, #1E1E1E 0%, #141414 60%, #C4A355 100%)', featured: false },
  { id: 'g3', alt: 'Zone musculation', category: 'gym', gradientFallback: 'linear-gradient(135deg, #0A0A0A 0%, #2D5A27 70%, #141414 100%)', featured: false },
  { id: 'g4', alt: 'Cabine spa', category: 'spa', gradientFallback: 'linear-gradient(135deg, #141414 0%, #C4A355 50%, #1E1E1E 100%)', featured: true },
  { id: 'g5', alt: 'Espace détente spa', category: 'spa', gradientFallback: 'linear-gradient(135deg, #1E1E1E 0%, #D4B870 40%, #141414 100%)', featured: false },
  { id: 'g6', alt: 'Rituel hammam', category: 'spa', gradientFallback: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 60%, #2D5A27 100%)', featured: true },
  { id: 'g7', alt: 'Studio Pilates', category: 'pilates', gradientFallback: 'linear-gradient(135deg, #141414 0%, #3D7A35 50%, #1E1E1E 100%)', featured: true },
  { id: 'g8', alt: 'Cours Reformer', category: 'pilates', gradientFallback: 'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 70%, #C4A355 100%)', featured: false },
  { id: 'g9', alt: 'Machines Reformer', category: 'pilates', gradientFallback: 'linear-gradient(135deg, #0A0A0A 0%, #3D7A35 50%, #141414 100%)', featured: false },
  { id: 'g10', alt: 'ORA Café', category: 'cafe', gradientFallback: 'linear-gradient(135deg, #141414 0%, #C4A355 40%, #2D5A27 100%)', featured: true },
  { id: 'g11', alt: 'Bar ORA le soir', category: 'cafe', gradientFallback: 'linear-gradient(135deg, #0A0A0A 0%, #D4B870 50%, #1E1E1E 100%)', featured: false },
  { id: 'g12', alt: 'Événement ORA', category: 'events', gradientFallback: 'linear-gradient(135deg, #2D5A27 0%, #C4A355 50%, #0A0A0A 100%)', featured: true },
]

// ==================== TEAM ====================

export const TEAM: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Marie-Claire Bongo',
    role: 'Directrice & Co-Fondatrice',
    bio: 'Passionnée de bien-être depuis 15 ans, Marie-Claire a fondé ORA avec la vision de créer un espace de luxe authentiquement africain.',
    specialties: ['Wellness Management', 'Spa Therapy'],
  },
  {
    id: 'tm2',
    name: 'Jean-Paul Mbida',
    role: 'Head Coach Pilates',
    bio: 'Certifié Balanced Body & Stott Pilates, Jean-Paul est l\'expert Reformer de l\'équipe avec 10 ans d\'expérience internationale.',
    specialties: ['Reformer Pilates', 'Rehabilitation', 'Posture Correction'],
  },
  {
    id: 'tm3',
    name: 'Aminata Kouyaté',
    role: 'Instructrice Pilates & Barre',
    bio: 'Ancienne danseuse professionnelle, Aminata apporte grâce et précision dans chacun de ses cours. Sa pédagogie est reconnue par tous.',
    specialties: ['Mat Pilates', 'Barre', 'Dance Conditioning'],
  },
  {
    id: 'tm4',
    name: 'Dr. Sophie Nguema',
    role: 'Responsable Spa & Soins',
    bio: 'Thérapeute certifiée internationale, Sophie a formé son équipe aux meilleures techniques de soins du monde et d\'Afrique.',
    specialties: ['Soins Corps', 'Aromathérapie', 'Massage Thérapeutique'],
  },
]

// ==================== FAQ ====================

export const FAQ_GYM: FaqItem[] = [
  {
    question: 'Quels équipements sont disponibles au Gym ORA ?',
    answer: 'Notre gym dispose d\'équipements de dernière génération : machines de musculation Technogym, tapis de course, vélos elliptiques, espace free weights avec haltères jusqu\'à 60kg, espace stretching et zone cardio.',
  },
  {
    question: 'Y a-t-il des cours collectifs inclus dans l\'abonnement gym ?',
    answer: 'L\'abonnement Essential inclut 2 cours collectifs par semaine. L\'abonnement Premium donne accès illimité à tous les cours collectifs. Contactez-nous pour plus d\'informations.',
  },
  {
    question: 'Proposez-vous des bilans forme initiaux ?',
    answer: 'Oui, chaque nouveau membre reçoit une évaluation fitness complète avec l\'un de nos coachs certifiés pour définir vos objectifs et créer un programme adapté.',
  },
  {
    question: 'Puis-je m\'inscrire pour un seul mois ?',
    answer: 'Nous proposons des abonnements mensuels sans engagement minimum. Des tarifs préférentiels sont disponibles pour les engagements trimestriels et annuels.',
  },
]

export const FAQ_SPA: FaqItem[] = [
  {
    question: 'Comment réserver un soin spa ?',
    answer: 'Vous pouvez réserver via notre page Réserver, par WhatsApp au +237 6XX XXX XXX, ou directement à la réception d\'ORA. La réservation à l\'avance est recommandée.',
  },
  {
    question: 'Dois-je arriver en avance pour mon soin ?',
    answer: 'Nous recommandons d\'arriver 15 minutes avant votre rendez-vous pour vous installer, profiter de l\'espace détente et compléter votre fiche santé si c\'est votre première visite.',
  },
  {
    question: 'Les soins conviennent-ils aux femmes enceintes ?',
    answer: 'Certains soins sont adaptés aux femmes enceintes. Merci de le mentionner lors de votre réservation. Notre équipe vous guidera vers les soins appropriés.',
  },
  {
    question: 'Quelle est la politique d\'annulation ?',
    answer: 'Les annulations doivent être effectuées au minimum 24 heures avant le rendez-vous. Au-delà, 50% du montant du soin pourra être facturé.',
  },
]

export const FAQ_PILATES: FaqItem[] = [
  {
    question: 'Je suis débutant(e), puis-je faire du Pilates Reformer ?',
    answer: 'Absolument ! Nous proposons des cours "Discovery" spécialement conçus pour les débutants sur Reformer. Une initiation individuelle peut aussi être organisée sur demande.',
  },
  {
    question: 'Combien de personnes par cours Reformer ?',
    answer: 'Les cours Reformer sont en semi-privé : maximum 6 participants pour garantir un suivi personnalisé et une attention individuelle optimale.',
  },
  {
    question: 'Dois-je apporter un équipement particulier ?',
    answer: 'Pour les cours Mat, apportez une tenue confortable. Pour les Reformer, des chaussettes antidérapantes sont obligatoires (disponibles à la boutique ORA).',
  },
]

export const FAQ_MEMBERSHIPS: FaqItem[] = [
  {
    question: 'Y a-t-il des frais d\'inscription ?',
    answer: 'Des frais d\'inscription uniques de 15 000 FCFA sont applicables. Ils sont offerts lors des promotions de lancement.',
  },
  {
    question: 'Puis-je changer d\'abonnement en cours de mois ?',
    answer: 'Vous pouvez upgrader votre abonnement à tout moment. Les downgrades prennent effet au mois suivant. Contactez notre équipe pour toute modification.',
  },
  {
    question: 'Les invités peuvent-ils utiliser le complexe ?',
    answer: 'L\'abonnement Elite inclut 1 invité par mois. Pour les autres abonnements, des passes journée sont disponibles à partir de 5 000 FCFA.',
  },
  {
    question: 'Comment fonctionne l\'accès aux soins spa inclus dans les abonnements ?',
    answer: 'Les soins inclus dans les abonnements Premium et Elite doivent être réservés à l\'avance. Ils sont soumis à disponibilité et ne sont pas reportables d\'un mois à l\'autre.',
  },
]

// ==================== BOOKING OPTIONS ====================

export const BOOKING_SERVICES = [
  { value: 'gym-visite', label: 'Visite du Gym' },
  { value: 'gym-coaching', label: 'Session de Coaching' },
  { value: 'spa-massage', label: 'Massage Relaxant' },
  { value: 'spa-soin-visage', label: 'Soin Visage Premium' },
  { value: 'spa-hammam', label: 'Rituel Hammam' },
  { value: 'spa-corps', label: 'Soin Corps Complet' },
  { value: 'pilates-mat', label: 'Cours Mat Pilates' },
  { value: 'pilates-reformer', label: 'Cours Reformer Pilates' },
  { value: 'cafe-reservation', label: 'Réservation Café/Restaurant' },
  { value: 'abonnement', label: 'Renseignements Abonnement' },
]

export const BOOKING_TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00',
]
