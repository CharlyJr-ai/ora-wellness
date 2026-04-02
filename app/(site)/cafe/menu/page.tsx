'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/shared/Button'

// ==================== DATA ====================

const DIETARY_LABELS: Record<string, { label: string; color: string }> = {
  vegetarian: { label: 'Végétarien', color: 'bg-ora-green/20 text-green-400 border-green-400/30' },
  'gluten-free': { label: 'Sans Gluten', color: 'bg-ora-gold/15 text-ora-gold border-ora-gold/30' },
  halal: { label: 'Halal', color: 'bg-white/10 text-ora-muted border-white/20' },
  spicy: { label: 'Épicé', color: 'bg-red-900/20 text-red-400 border-red-400/30' },
  vegan: { label: 'Vegan', color: 'bg-emerald-900/20 text-emerald-400 border-emerald-400/30' },
  signature: { label: 'Signature', color: 'bg-ora-gold/20 text-ora-gold border-ora-gold/40' },
}

type DietaryTag = 'vegetarian' | 'gluten-free' | 'halal' | 'spicy' | 'vegan' | 'signature'

interface MenuItem {
  id: string
  name: string
  nameEn: string
  description: string
  price: number
  category: string
  dietary: DietaryTag[]
}

const MENU_ITEMS: MenuItem[] = [
  // Entrées
  {
    id: 'e1',
    name: 'Tartare de Thon au Sésame',
    nameEn: 'Tuna Tartare with Sesame',
    description: 'Thon frais de l\'Atlantique, avocat créole, sauce ponzu maison, graines de sésame dorées, chips de wonton.',
    price: 6500,
    category: 'entrees',
    dietary: ['gluten-free', 'halal'],
  },
  {
    id: 'e2',
    name: 'Velouté de Patate Douce',
    nameEn: 'Sweet Potato Velvet Soup',
    description: 'Crème de patate douce locale, lait de coco, gingembre frais, huile de citronnelle, herbes du jardin.',
    price: 4500,
    category: 'entrees',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'e3',
    name: 'Bruschetta aux Crevettes Grillées',
    nameEn: 'Grilled Shrimp Bruschetta',
    description: 'Pain artisanal toasté, crevettes royales, tomates confites, pesto de basilic africain, zeste de citron vert.',
    price: 5500,
    category: 'entrees',
    dietary: ['halal'],
  },
  {
    id: 'e4',
    name: 'Salade ORA Signature',
    nameEn: 'ORA Signature Salad',
    description: 'Mélange de jeunes pousses, mangue fraîche, noix de cajou caramélisées, vinaigrette aux agrumes du Cameroun.',
    price: 4800,
    category: 'entrees',
    dietary: ['vegetarian', 'gluten-free', 'vegan', 'signature'],
  },
  {
    id: 'e5',
    name: 'Accra de Morue',
    nameEn: 'Salt Cod Fritters',
    description: 'Beignets de morue dorés, sauce pimentée maison, oignons caramélisés, herbes fraîches.',
    price: 4200,
    category: 'entrees',
    dietary: ['halal'],
  },
  // Plats
  {
    id: 'p1',
    name: 'Poulet Braisé Bonapriso',
    nameEn: 'Bonapriso Braised Chicken',
    description: 'Demi-poulet fermier mariné 24h aux épices du Cameroun, légumes rôtis, sauce ndolé modernisée, riz pilaf aux herbes.',
    price: 9500,
    category: 'plats',
    dietary: ['gluten-free', 'halal', 'signature'],
  },
  {
    id: 'p2',
    name: 'Filet de Bar en Papillote',
    nameEn: 'Sea Bass Fillet en Papillote',
    description: 'Bar de l\'Atlantique, légumes du maraîcher, sauce au beurre citronné, purée de plantain, salsa verte.',
    price: 12000,
    category: 'plats',
    dietary: ['gluten-free', 'halal'],
  },
  {
    id: 'p3',
    name: 'Bowl Wellness Végétal',
    nameEn: 'Wellness Vegetal Bowl',
    description: 'Riz de chou-fleur, légumineuses locales, avocat, légumes fermentés, tahini au sésame, graines & micro-pousses.',
    price: 7800,
    category: 'plats',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'p4',
    name: 'Côte de Boeuf Grillée',
    nameEn: 'Grilled Beef Rib',
    description: 'Côte de boeuf local (350g), beurre composé aux herbes, frites artisanales, salade verte, sauce au poivre vert.',
    price: 16500,
    category: 'plats',
    dietary: ['gluten-free', 'halal'],
  },
  {
    id: 'p5',
    name: 'Pad Thaï ORA',
    nameEn: 'ORA Pad Thai',
    description: 'Nouilles de riz sautées, crevettes & tofu, sauce tamarin maison, cacahuètes concassées, pousses de soja, citron vert.',
    price: 8500,
    category: 'plats',
    dietary: ['halal', 'spicy'],
  },
  {
    id: 'p6',
    name: 'Risotto aux Champignons Sauvages',
    nameEn: 'Wild Mushroom Risotto',
    description: 'Riz arborio crémeux, mélange de champignons sauvages, parmesan affiné, truffe noire, huile d\'olive vierge.',
    price: 9000,
    category: 'plats',
    dietary: ['vegetarian'],
  },
  // Desserts
  {
    id: 'd1',
    name: 'Fondant au Chocolat ORA',
    nameEn: 'ORA Chocolate Lava Cake',
    description: 'Coulant au chocolat noir 70%, glace vanille bourbon, caramel fleur de sel, tuile croustillante.',
    price: 4500,
    category: 'desserts',
    dietary: ['vegetarian', 'signature'],
  },
  {
    id: 'd2',
    name: 'Tiramisu à la Banane Plantain',
    nameEn: 'Plantain Tiramisu',
    description: 'Réinterprétation du tiramisu classique avec banane plantain caramélisée, café camerounais, mascarpone léger.',
    price: 3800,
    category: 'desserts',
    dietary: ['vegetarian'],
  },
  {
    id: 'd3',
    name: 'Tarte Tatin Mangue',
    nameEn: 'Mango Tatin Tart',
    description: 'Mangue locale caramélisée, pâte feuilletée beurre, glace coco, crème anglaise à la cardamome.',
    price: 4200,
    category: 'desserts',
    dietary: ['vegetarian'],
  },
  {
    id: 'd4',
    name: 'Sorbets Tropicaux Maison',
    nameEn: 'House Tropical Sorbets',
    description: 'Trio de sorbets : ananas-basilic, fruit de la passion, corossol. Accompagnés de tuiles au sésame.',
    price: 3200,
    category: 'desserts',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'd5',
    name: 'Panna Cotta au Lait de Coco',
    nameEn: 'Coconut Milk Panna Cotta',
    description: 'Panna cotta légère au lait de coco, coulis de fruits rouges, zeste de citron vert, fleurs comestibles.',
    price: 3500,
    category: 'desserts',
    dietary: ['vegetarian', 'gluten-free'],
  },
  // Boissons
  {
    id: 'b1',
    name: 'Café ORA Single Origin',
    nameEn: 'ORA Single Origin Coffee',
    description: 'Grains sélectionnés des hauts plateaux camerounais, torréfaction artisanale, extraction à l\'espresso.',
    price: 2000,
    category: 'boissons',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'b2',
    name: 'Thé Aux Herbes du Cameroun',
    nameEn: 'Cameroonian Herbal Tea',
    description: 'Infusion de plantes médicinales locales : citronnelle, gingembre, feuilles de kinkeliba, miel pur.',
    price: 2500,
    category: 'boissons',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'b3',
    name: 'Jus de Bissap Frais',
    nameEn: 'Fresh Hibiscus Juice',
    description: 'Fleurs d\'hibiscus séchées, sucre de canne non raffiné, menthe fraîche, eau minérale pétillante.',
    price: 2800,
    category: 'boissons',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'b4',
    name: 'Latte Curcuma & Gingembre',
    nameEn: 'Turmeric Ginger Latte',
    description: 'Lait végétal d\'avoine, curcuma bio, gingembre frais, miel, cannelle, poivre noir — anti-inflammatoire.',
    price: 3200,
    category: 'boissons',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'b5',
    name: 'Eau Minérale Infusée',
    nameEn: 'Infused Mineral Water',
    description: 'Eau plate infusée concombre-menthe, citron-gingembre ou pastèque-basilic. Carafe 750ml.',
    price: 2000,
    category: 'boissons',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  // Cocktails
  {
    id: 'c1',
    name: 'ORA Sunset',
    nameEn: 'ORA Sunset',
    description: 'Rhum agricole, jus de mangue frais, gingembre, citron vert, sirop de fleur d\'hibiscus, piment de Cayenne.',
    price: 5500,
    category: 'cocktails',
    dietary: ['gluten-free'],
  },
  {
    id: 'c2',
    name: 'Douala Mule',
    nameEn: 'Douala Mule',
    description: 'Vodka premium, ginger beer artisanal camerounais, citron vert, menthe fraîche, angostura bitters.',
    price: 5000,
    category: 'cocktails',
    dietary: ['gluten-free'],
  },
  {
    id: 'c3',
    name: 'Jungle Collins',
    nameEn: 'Jungle Collins',
    description: 'Gin botanique, jus d\'ananas frais, basilic africain, eau de coco, eau pétillante, fleurs comestibles.',
    price: 5800,
    category: 'cocktails',
    dietary: ['gluten-free', 'signature'],
  },
  {
    id: 'c4',
    name: 'Mock-Wellness (Sans Alcool)',
    nameEn: 'Mock-Wellness (Non-Alcoholic)',
    description: 'Kombucha maison au gingembre, soda à la fleur de sureau, citron vert, menthe, mousse de lait de coco.',
    price: 4500,
    category: 'cocktails',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 'c5',
    name: 'Negroni Africain',
    nameEn: 'African Negroni',
    description: 'Gin aux épices locales, vermouth rouge, bitter d\'écorce de cacao du Cameroun, orange sanguine.',
    price: 6000,
    category: 'cocktails',
    dietary: ['gluten-free'],
  },
  // Smoothies
  {
    id: 's1',
    name: 'Green Detox Power',
    nameEn: 'Green Detox Power',
    description: 'Épinards frais, concombre, pomme verte, gingembre, citron vert, eau de coco, spiruline bio.',
    price: 3800,
    category: 'smoothies',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 's2',
    name: 'Tropical Boost',
    nameEn: 'Tropical Boost',
    description: 'Mangue, ananas, banane, lait de coco, graines de chia, curcuma, poivre noir. Riche en enzymes digestives.',
    price: 4000,
    category: 'smoothies',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 's3',
    name: 'Protein Recovery',
    nameEn: 'Protein Recovery',
    description: 'Banane, beurre d\'amande, protéine de chanvre bio, lait d\'avoine, miel, cacao cru, graines de lin.',
    price: 4500,
    category: 'smoothies',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 's4',
    name: 'Baya Rouge Antioxydant',
    nameEn: 'Red Berry Antioxidant',
    description: 'Fruits rouges frais & surgelés, betterave, pomme, jus de grenade, acaï en poudre, citron.',
    price: 4200,
    category: 'smoothies',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
  {
    id: 's5',
    name: 'Vanille-Cajou Crème',
    nameEn: 'Vanilla Cashew Cream',
    description: 'Cajou trempés, vanille de Madagascar, sirop d\'érable, cannelle, noix de muscade, lait d\'amande.',
    price: 4200,
    category: 'smoothies',
    dietary: ['vegetarian', 'gluten-free', 'vegan'],
  },
]

const CATEGORIES = [
  { id: 'all', label: 'Tout' },
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'cocktails', label: 'Cocktails' },
  { id: 'smoothies', label: 'Smoothies' },
]

// ==================== COMPONENTS ====================

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  const config = DIETARY_LABELS[tag]
  if (!config) return null
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[10px] font-jost font-medium tracking-wider uppercase border rounded-sm ${config.color}`}
    >
      {config.label}
    </span>
  )
}

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-ora-charcoal border border-white/8 hover:border-white/20 transition-all duration-300 p-6 flex flex-col gap-3"
    >
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 w-0 h-[1px] bg-gradient-to-r from-ora-gold to-transparent group-hover:w-full transition-all duration-500" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3
            className="font-cormorant text-xl font-light text-white leading-tight"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {item.name}
          </h3>
          <p className="font-jost text-xs text-ora-muted mt-0.5 tracking-wider">
            {item.nameEn}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span
            className="font-cormorant text-2xl font-light"
            style={{ color: '#C4A355', fontFamily: 'var(--font-cormorant)' }}
          >
            {item.price.toLocaleString('fr-FR')}
          </span>
          <span className="font-jost text-xs text-ora-muted ml-1">FCFA</span>
        </div>
      </div>

      <p className="font-jost text-sm text-white/60 leading-relaxed">{item.description}</p>

      {item.dietary.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.dietary.map((tag) => (
            <DietaryBadge key={tag} tag={tag} />
          ))}
        </div>
      )}
    </motion.div>
  )
}

// ==================== PAGE ====================

export default function CafeMenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <main className="min-h-screen bg-ora-black">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(196,163,85,0.2) 0%, transparent 70%)',
          }}
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-jost text-xs text-ora-gold tracking-[0.3em] uppercase mb-4"
          >
            ORA Café & Bar
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-cormorant text-5xl md:text-7xl font-light text-white mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Notre Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-jost text-ora-muted max-w-xl mx-auto leading-relaxed"
          >
            Une cuisine de wellness inspirée des saveurs d'Afrique et du monde.
            Des ingrédients locaux, des recettes créatives, un cadre unique.
          </motion.p>

          {/* Price anchors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 inline-flex items-center gap-4 px-6 py-3 border border-ora-gold/30 bg-ora-gold/5"
          >
            <span className="font-jost text-xs text-ora-gold tracking-widest uppercase">
              Menus à partir de 4 000 FCFA
            </span>
            <span className="w-px h-4 bg-ora-gold/30" />
            <span className="font-jost text-xs text-ora-gold tracking-widest uppercase">
              Boissons à partir de 2 000 FCFA
            </span>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-0 z-40 bg-ora-black/95 backdrop-blur-sm border-b border-white/8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 font-jost text-xs tracking-[0.2em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-ora-gold text-ora-black border-ora-gold'
                    : 'bg-transparent text-ora-muted border-white/15 hover:text-white hover:border-white/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeCategory === 'all' ? (
                // Show all categories grouped
                <>
                  {CATEGORIES.slice(1).map((cat) => {
                    const items = MENU_ITEMS.filter((i) => i.category === cat.id)
                    return (
                      <div key={cat.id} className="mb-16">
                        <div className="flex items-center gap-6 mb-8">
                          <h2
                            className="font-cormorant text-4xl font-light text-white"
                            style={{ fontFamily: 'var(--font-cormorant)' }}
                          >
                            {cat.label}
                          </h2>
                          <div className="flex-1 h-px bg-gradient-to-r from-ora-gold/30 to-transparent" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                          {items.map((item, idx) => (
                            <MenuItemCard key={item.id} item={item} index={idx} />
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filtered.map((item, idx) => (
                    <MenuItemCard key={item.id} item={item} index={idx} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Legend */}
      <section className="pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div
            className="border border-white/8 bg-ora-charcoal/50 p-8"
          >
            <p className="font-jost text-xs text-ora-muted tracking-widest uppercase mb-4">Légende des badges</p>
            <div className="flex flex-wrap gap-3">
              {Object.entries(DIETARY_LABELS).map(([key, val]) => (
                <DietaryBadge key={key} tag={key as DietaryTag} />
              ))}
            </div>
            <p className="font-jost text-xs text-ora-muted mt-4 leading-relaxed max-w-lg">
              Informez-nous de vos allergies ou restrictions alimentaires lors de votre commande.
              Notre cuisine s'adapte à vos besoins. Tous les plats sont préparés avec des ingrédients
              locaux et de saison.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-white/8">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2
            className="font-cormorant text-3xl md:text-4xl font-light text-white mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Réservez Votre Table
          </h2>
          <p className="font-jost text-ora-muted mb-8">
            Disponible 7j/7 de 8h à 23h · Terrasse & Salon intérieur
          </p>
          <Button variant="gold" size="lg" href="/book?service=cafe">
            Réserver une Table
          </Button>
        </div>
      </section>
    </main>
  )
}
