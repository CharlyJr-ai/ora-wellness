'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { NAV_LINKS } from '@/lib/constants'
import { Button } from '@/components/shared/Button'
import { MobileMenu } from './MobileMenu'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { hasScrolled } = useScrollProgress(80)
  const pathname = usePathname()

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-30 transition-all duration-500',
          hasScrolled
            ? 'bg-ora-dark/95 backdrop-blur-md border-b border-white/5 shadow-[0_2px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        )}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className="font-cormorant italic text-3xl font-light text-ora-gold hover:text-ora-gold-l transition-colors z-10"
              style={{ fontFamily: 'var(--font-cormorant)' }}
              aria-label="ORA Wellness — Retour à l'accueil"
            >
              ORA
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'font-jost text-sm tracking-widest uppercase transition-colors duration-200 relative group',
                      isActive ? 'text-ora-gold' : 'text-white/70 hover:text-white'
                    )}
                  >
                    {link.labelFr}
                    {/* Underline indicator */}
                    <span
                      className={cn(
                        'absolute -bottom-1 left-0 h-px bg-ora-gold transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </Link>
                )
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Desktop CTA */}
              <div className="hidden lg:block">
                <Button variant="primary" size="sm" href="/book">
                  Réserver
                </Button>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-white"
                aria-label="Ouvrir le menu"
                aria-expanded={mobileOpen}
              >
                <span
                  className={cn(
                    'w-6 h-px bg-current transition-all duration-300',
                    mobileOpen && 'rotate-45 translate-y-[3.5px]'
                  )}
                />
                <span
                  className={cn(
                    'w-6 h-px bg-current transition-all duration-300',
                    mobileOpen && '-rotate-45 -translate-y-[3.5px]'
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        currentPath={pathname}
      />
    </>
  )
}
