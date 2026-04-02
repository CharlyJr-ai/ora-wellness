import Link from 'next/link'
import { Instagram, MessageCircle, MapPin, Phone, Mail, ExternalLink } from 'lucide-react'
import {
  FOOTER_SERVICES,
  FOOTER_PAGES,
  FOOTER_LEGAL,
  SITE_SETTINGS,
} from '@/lib/constants'

// TikTok icon SVG
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="bg-ora-black border-t border-white/5"
      aria-label="Pied de page ORA Wellness"
    >
      {/* Main footer content */}
      <div className="container-site py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* Brand column — spans 2 on large */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block font-cormorant italic text-4xl font-light text-ora-gold hover:text-ora-gold-l transition-colors mb-3"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              ORA
            </Link>
            <p className="font-cormorant italic text-lg text-ora-sand mb-6" style={{ fontFamily: 'var(--font-cormorant)' }}>
              {SITE_SETTINGS.tagline}
            </p>
            <p className="font-jost text-sm text-white/50 leading-relaxed mb-8 max-w-xs">
              Complexe de bien-être de luxe au cœur de Bonapriso, Douala. Gym, Spa, Pilates & Café — une expérience ORA unique.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4 mb-8">
              <a
                href={`https://instagram.com/${SITE_SETTINGS.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 text-white/40 hover:text-ora-gold hover:border-ora-gold/40 transition-all duration-200"
                aria-label="Instagram ORA Wellness"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`https://tiktok.com/@${SITE_SETTINGS.tiktok}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 text-white/40 hover:text-ora-gold hover:border-ora-gold/40 transition-all duration-200"
                aria-label="TikTok ORA Wellness"
              >
                <TikTokIcon size={18} />
              </a>
              <a
                href={`https://wa.me/${SITE_SETTINGS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 text-white/40 hover:text-ora-gold hover:border-ora-gold/40 transition-all duration-200"
                aria-label="WhatsApp ORA Wellness"
              >
                <MessageCircle size={18} />
              </a>
            </div>

            {/* Contact info */}
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-ora-gold shrink-0 mt-0.5" />
                <p className="font-jost text-xs text-white/40 leading-relaxed">
                  {SITE_SETTINGS.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-ora-gold shrink-0" />
                <a
                  href={`tel:${SITE_SETTINGS.phone}`}
                  className="font-jost text-xs text-white/40 hover:text-white/70 transition-colors"
                >
                  {SITE_SETTINGS.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-ora-gold shrink-0" />
                <a
                  href={`mailto:${SITE_SETTINGS.email}`}
                  className="font-jost text-xs text-white/40 hover:text-white/70 transition-colors"
                >
                  {SITE_SETTINGS.email}
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-jost text-xs font-medium tracking-[0.3em] uppercase text-ora-gold mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jost text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.labelFr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="font-jost text-xs font-medium tracking-[0.3em] uppercase text-ora-gold mb-6">
              Découvrir
            </h3>
            <ul className="space-y-3">
              {FOOTER_PAGES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jost text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.labelFr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-jost text-xs font-medium tracking-[0.3em] uppercase text-ora-gold mb-6">
              Légal
            </h3>
            <ul className="space-y-3">
              {FOOTER_LEGAL.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-jost text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.labelFr}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Opening hours teaser */}
            <div className="mt-8">
              <h4 className="font-jost text-xs font-medium tracking-[0.3em] uppercase text-white/30 mb-4">
                Horaires Gym
              </h4>
              <p className="font-jost text-xs text-white/30 leading-loose">
                Lun – Ven: 06h – 22h<br />
                Samedi: 07h – 20h<br />
                Dimanche: 08h – 18h
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-jost text-xs text-white/25">
            © {year} ORA Wellness. Tous droits réservés.
          </p>
          <p className="font-jost text-xs text-white/20">
            Rue Njo-Njo, Bonapriso, Douala, Cameroun
          </p>
        </div>
      </div>
    </footer>
  )
}
