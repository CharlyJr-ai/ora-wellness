'use client'

import { useEffect, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { TESTIMONIALS } from '@/lib/constants'

export function TestimonialsSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const interval = setInterval(() => emblaApi.scrollNext(), 5000)
    return () => clearInterval(interval)
  }, [emblaApi])

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: '#141414' }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, #C4A355 0%, transparent 60%)',
        }}
      />

      <div className="container-site relative">
        <SectionHeader
          eyebrow="Témoignages"
          title="Ils Parlent d'ORA"
          align="center"
          className="mb-16"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel */}
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="embla__slide px-4 lg:px-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative text-center py-10 px-8 lg:px-16"
                    style={{
                      background: 'rgba(30,30,30,0.5)',
                      border: '1px solid rgba(196,163,85,0.1)',
                    }}
                  >
                    {/* Quote icon */}
                    <div className="flex justify-center mb-6">
                      <Quote size={32} className="text-ora-gold/30" />
                    </div>

                    {/* Stars */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="#C4A355" color="#C4A355" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote
                      className="font-cormorant italic text-white text-xl lg:text-2xl leading-relaxed mb-8"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-px bg-ora-gold/30 mb-3" />
                      <p className="font-jost font-medium text-white text-sm">
                        {testimonial.name}
                      </p>
                      <p className="font-jost text-xs text-ora-muted tracking-widest">
                        {testimonial.service}
                      </p>
                    </div>

                    {/* Verified badge */}
                    {testimonial.verified && (
                      <div className="absolute top-4 right-4">
                        <span className="font-jost text-[10px] text-ora-green-pale/50 tracking-widest uppercase">
                          Vérifié
                        </span>
                      </div>
                    )}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={scrollPrev}
            className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all duration-200 bg-ora-dark"
            aria-label="Témoignage précédent"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all duration-200 bg-ora-dark"
            aria-label="Témoignage suivant"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className="w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-ora-gold/60 transition-colors"
              aria-label={`Aller au témoignage ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
