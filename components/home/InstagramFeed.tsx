'use client'

import { motion } from 'framer-motion'
import { Instagram, ExternalLink } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'

const instagramPosts = [
  {
    id: 'ig1',
    caption: 'La sérénité au quotidien — ORA Spa 🌿',
    gradient: 'linear-gradient(135deg, #141414 0%, #2D5A27 60%, #C4A355 100%)',
  },
  {
    id: 'ig2',
    caption: 'Renforcement & Performance 💪',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #141414 50%, #3D7A35 100%)',
  },
  {
    id: 'ig3',
    caption: 'Ritual Hammam — Pure indulgence ✨',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #C4A355 50%, #1E1E1E 100%)',
  },
  {
    id: 'ig4',
    caption: 'ORA Café — L\'heure dorée 🌅',
    gradient: 'linear-gradient(135deg, #141414 0%, #D4B870 55%, #0A0A0A 100%)',
  },
  {
    id: 'ig5',
    caption: 'Reformer Pilates — Precision & Flow 🧘',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 70%, #141414 100%)',
  },
  {
    id: 'ig6',
    caption: 'Bien-être accessible au quotidien 💚',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #1E1E1E 40%, #C4A355 90%, #141414 100%)',
  },
  {
    id: 'ig7',
    caption: 'Cocktails artisanaux au ORA Bar 🍹',
    gradient: 'linear-gradient(135deg, #141414 0%, #C4A355 45%, #2D5A27 100%)',
  },
  {
    id: 'ig8',
    caption: 'Morning stretch — Commencez bien 🌄',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 50%, #141414 100%)',
  },
  {
    id: 'ig9',
    caption: 'ORA Wellness — Votre sanctuaire 🏛️',
    gradient: 'linear-gradient(135deg, #0A0A0A 0%, #141414 30%, #D4B870 70%, #1E1E1E 100%)',
  },
]

export function InstagramFeed() {
  return (
    <section className="section-padding bg-ora-black overflow-hidden">
      <div className="container-site">
        <SectionHeader
          eyebrow="Instagram"
          title="@ora.cameroon"
          subtitle="Suivez-nous pour découvrir l'univers ORA au quotidien — inspirations, coulisses et moments forts."
          align="center"
          className="mb-12"
        />

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1 mb-10">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative aspect-square overflow-hidden cursor-pointer"
            >
              {/* Gradient background */}
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{ background: post.gradient }}
              />

              {/* Instagram icon overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: 'rgba(10,10,10,0.7)' }}
              >
                <Instagram size={22} className="text-white mb-3" />
                <p className="font-jost text-xs text-white/80 text-center px-3 leading-snug">
                  {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <a
            href="https://instagram.com/ora.cameroon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-jost text-sm tracking-widest uppercase text-white/60 hover:text-ora-gold transition-colors duration-200 border border-white/10 hover:border-ora-gold/30 px-8 py-4"
          >
            <Instagram size={16} />
            Suivre @ora.cameroon
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  )
}
