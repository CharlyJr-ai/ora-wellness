'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

type Category = 'all' | 'gym' | 'spa' | 'pilates' | 'cafe' | 'events'

interface GalleryItemData {
  id: number
  category: Exclude<Category, 'all'>
  title: string
  gradient: string
  span?: 'tall' | 'wide' | 'normal'
}

const GALLERY_ITEMS: GalleryItemData[] = [
  { id: 1, category: 'gym', title: 'Espace Musculation', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 100%)', span: 'tall' },
  { id: 2, category: 'spa', title: 'Cabine de Massage', gradient: 'linear-gradient(135deg, #141414 0%, #8A6A3A 60%, #C4A355 100%)' },
  { id: 3, category: 'cafe', title: 'Terrasse ORA Café', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #8A5A2A 100%)', span: 'wide' },
  { id: 4, category: 'pilates', title: 'Studio Pilates', gradient: 'linear-gradient(135deg, #141414 0%, #3D7A35 100%)' },
  { id: 5, category: 'gym', title: 'Zone Cardio', gradient: 'linear-gradient(150deg, #0A0A0A 0%, #2D5A27 80%)', span: 'tall' },
  { id: 6, category: 'events', title: 'Soirée de Lancement', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 100%)' },
  { id: 7, category: 'spa', title: 'Rituel Hammam', gradient: 'linear-gradient(160deg, #1E1E1E 0%, #C4A355 100%)', span: 'wide' },
  { id: 8, category: 'cafe', title: 'Cuisine ORA', gradient: 'linear-gradient(135deg, #141414 0%, #7A4A1A 100%)' },
  { id: 9, category: 'pilates', title: 'Cours Mat Pilates', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #2D5A27 100%)', span: 'tall' },
  { id: 10, category: 'gym', title: 'Free Weights', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 100%)' },
  { id: 11, category: 'events', title: 'Wellness Day ORA', gradient: 'linear-gradient(135deg, #141414 0%, #C4A355 80%)', span: 'wide' },
  { id: 12, category: 'spa', title: 'Soin Visage', gradient: 'linear-gradient(160deg, #141414 0%, #B89A50 100%)' },
  { id: 13, category: 'cafe', title: 'Cocktails du Soir', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #9A6530 100%)', span: 'tall' },
  { id: 14, category: 'gym', title: 'Vestiaires Premium', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 60%, #1E1E1E 100%)' },
  { id: 15, category: 'pilates', title: 'Reformer Session', gradient: 'linear-gradient(135deg, #141414 0%, #3D7A35 70%)' },
  { id: 16, category: 'events', title: 'ORA x Expats Night', gradient: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 70%, #2D5A27 100%)', span: 'wide' },
  { id: 17, category: 'spa', title: 'Aromathérapie', gradient: 'linear-gradient(135deg, #141414 0%, #A08840 100%)' },
  { id: 18, category: 'cafe', title: 'Brunch Weekend', gradient: 'linear-gradient(135deg, #1E1E1E 0%, #8A5A1A 100%)', span: 'tall' },
]

const FILTERS: { label: string; value: Category }[] = [
  { label: 'Tout', value: 'all' },
  { label: 'Gym', value: 'gym' },
  { label: 'Spa', value: 'spa' },
  { label: 'Pilates', value: 'pilates' },
  { label: 'Café', value: 'cafe' },
  { label: 'Événements', value: 'events' },
]

export default function GalleryPage() {
  const [active, setActive] = useState<Category>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = active === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active)

  const openLightbox = (id: number) => setLightbox(id)
  const closeLightbox = () => setLightbox(null)
  const currentIndex = lightbox !== null ? filtered.findIndex((i) => i.id === lightbox) : -1
  const prev = () => {
    if (currentIndex > 0) setLightbox(filtered[currentIndex - 1].id)
  }
  const next = () => {
    if (currentIndex < filtered.length - 1) setLightbox(filtered[currentIndex + 1].id)
  }

  return (
    <main className="bg-ora-black text-white min-h-screen">
      {/* Hero */}
      <section className="pt-40 pb-16 px-6 text-center" style={{ background: 'linear-gradient(180deg, #141414 0%, #0A0A0A 100%)' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-4">ORA Wellness</p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light text-white mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Notre <em className="italic text-ora-gold">Galerie</em>
          </h1>
          <p className="font-jost text-sm text-ora-muted max-w-md mx-auto">
            Découvrez l&apos;univers ORA à travers nos espaces, nos services et nos moments forts.
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-8 max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`font-jost text-xs tracking-widest uppercase px-5 py-2.5 border transition-all duration-300 ${
                active === f.value
                  ? 'bg-ora-gold text-ora-black border-ora-gold'
                  : 'bg-transparent text-ora-muted border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`break-inside-avoid cursor-pointer group relative overflow-hidden ${
                  item.span === 'tall' ? 'aspect-[3/4]' : item.span === 'wide' ? 'aspect-[4/3]' : 'aspect-square'
                }`}
                onClick={() => openLightbox(item.id)}
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: item.gradient }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-ora-black/0 group-hover:bg-ora-black/50 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3">
                    <ZoomIn size={24} className="text-white" />
                    <span className="font-jost text-xs tracking-widest uppercase text-white">{item.title}</span>
                  </div>
                </div>
                {/* Category badge */}
                <div className="absolute bottom-3 left-3">
                  <span className="font-jost text-[10px] tracking-widest uppercase px-2 py-1 bg-ora-black/60 text-ora-muted">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && currentIndex !== -1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ora-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-full h-full"
                style={{ background: filtered[currentIndex].gradient }}
              />
              <div className="absolute inset-0 flex items-end p-6">
                <div>
                  <span className="font-jost text-[10px] tracking-widest uppercase text-ora-gold">{filtered[currentIndex].category}</span>
                  <p className="font-cormorant text-2xl text-white mt-1" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    {filtered[currentIndex].title}
                  </p>
                </div>
              </div>
              {/* Controls */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 w-9 h-9 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X size={18} className="text-white" />
              </button>
              {currentIndex > 0 && (
                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={18} className="text-white" />
                </button>
              )}
              {currentIndex < filtered.length - 1 && (
                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={18} className="text-white" />
                </button>
              )}
              <div className="absolute bottom-4 right-6 font-jost text-xs text-ora-muted">
                {currentIndex + 1} / {filtered.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
