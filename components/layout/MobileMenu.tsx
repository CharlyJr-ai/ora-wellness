'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { X, Instagram, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'
import { Button } from '@/components/shared/Button'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  currentPath?: string
}

export function MobileMenu({ isOpen, onClose, currentPath }: MobileMenuProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: {
      opacity: 0,
      x: '100%',
      transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  }

  const linkVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.1 + i * 0.07, duration: 0.4 },
    }),
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-ora-dark z-50 flex flex-col"
            style={{ background: '#141414' }}
          >
            {/* Subtle gold border on left */}
            <div className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ora-gold/30 to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-white/5">
              <Link
                href="/"
                onClick={onClose}
                className="font-cormorant italic text-3xl font-light text-ora-gold"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                ORA
              </Link>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                aria-label="Fermer le menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-8 py-10 overflow-y-auto">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`
                        block py-4 font-cormorant text-4xl font-light
                        border-b border-white/5
                        transition-colors duration-200
                        ${currentPath === link.href
                          ? 'text-ora-gold'
                          : 'text-white hover:text-ora-gold'
                        }
                      `}
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {link.labelFr}
                    </Link>
                  </motion.li>
                ))}

                {/* Extra links */}
                {[
                  { label: 'Galerie', href: '/gallery' },
                  { label: 'À Propos', href: '/about' },
                  { label: 'Contact', href: '/contact' },
                ].map((link, i) => (
                  <motion.li
                    key={link.href}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                    custom={NAV_LINKS.length + i}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block py-3 font-jost text-sm text-white/50 hover:text-white/80 transition-colors tracking-widest uppercase border-b border-white/5"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* CTA */}
              <motion.div
                className="mt-10"
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                custom={NAV_LINKS.length + 4}
              >
                <Button
                  variant="primary"
                  size="lg"
                  href="/book"
                  fullWidth
                  onClick={onClose}
                  className="justify-center"
                >
                  Réserver
                </Button>
              </motion.div>
            </nav>

            {/* Footer */}
            <div className="px-8 py-6 border-t border-white/5">
              <div className="flex items-center gap-6 mb-4">
                <a
                  href="https://instagram.com/ora.cameroon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-ora-gold transition-colors"
                  aria-label="Instagram ORA"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/237600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-ora-gold transition-colors"
                  aria-label="WhatsApp ORA"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
              <p className="font-jost text-xs text-white/30">
                Rue Njo-Njo, Bonapriso, Douala
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
