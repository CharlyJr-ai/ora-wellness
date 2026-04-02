'use client'

import { motion } from 'framer-motion'
import { MapPin, Instagram, ExternalLink, Heart, Users, Star, Zap } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/shared/Button'
import { SITE_SETTINGS } from '@/lib/constants'

const VALUES = [
  {
    icon: Heart,
    title: 'Wellness',
    description:
      'Nous croyons que le bien-être est un droit universel. Chaque service ORA est conçu pour nourrir le corps, l\'esprit et l\'âme dans un environnement d\'excellence.',
    color: '#C4A355',
  },
  {
    icon: Users,
    title: 'Communauté',
    description:
      'ORA est plus qu\'un club — c\'est une communauté de passionnés. Expatriés, professionnels, artistes : une diversité qui enrichit l\'expérience de chacun.',
    color: '#2D5A27',
  },
  {
    icon: Star,
    title: 'Excellence',
    description:
      'Chaque détail compte. Des équipements aux soins, en passant par l\'accueil et l\'ambiance, nous refusons la médiocrité et exigeons le meilleur.',
    color: '#C4A355',
  },
  {
    icon: Zap,
    title: 'Lifestyle',
    description:
      'ORA incarne un art de vivre — actif, raffiné, connecté. Gym le matin, spa l\'après-midi, café festif le soir : votre journée idéale, repensée.',
    color: '#3D7A35',
  },
]

const TEAM = [
  {
    name: 'Directeur Général',
    role: 'Fondateur & Vision',
    bio: 'À l\'origine du projet ORA, avec la vision de créer le premier complexe wellness de standing international à Douala.',
    gradient: 'linear-gradient(135deg, #2D5A27 0%, #141414 100%)',
  },
  {
    name: 'Manager Gym',
    role: 'Fitness & Performance',
    bio: 'Coach certifié avec plus de 10 ans d\'expérience, il supervise l\'espace gym et les programmes de coaching personnalisé.',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #3D7A35 100%)',
  },
  {
    name: 'Directrice Spa',
    role: 'Soins & Bien-être',
    bio: 'Esthéticienne et thérapeute de formation, elle a conçu tous les protocoles de soins exclusifs ORA Spa.',
    gradient: 'linear-gradient(135deg, #141414 0%, #C4A355 100%)',
  },
  {
    name: 'Instructrice Pilates',
    role: 'Pilates & Mouvement',
    bio: 'Certifiée STOTT Pilates, elle enseigne le Mat et le Reformer avec une approche personnalisée et bienveillante.',
    gradient: 'linear-gradient(135deg, #1E1E1E 0%, #2D5A27 80%)',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export default function AboutPage() {
  return (
    <main className="bg-ora-black text-white min-h-screen">
      {/* Hero */}
      <section
        className="relative pt-40 pb-28 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #141414 0%, #0A0A0A 60%, #1A2A18 100%)' }}
      >
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-10"
          style={{ background: 'radial-gradient(ellipse at top right, #2D5A27 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p variants={fadeUp} className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-6">
              Notre Histoire
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-cormorant text-5xl md:text-7xl font-light text-white mb-8 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              L&apos;Histoire d&apos;
              <br />
              <em className="italic text-ora-gold">ORA Wellness</em>
            </motion.h1>
            <motion.div
              variants={fadeUp}
              className="w-16 h-px bg-ora-gold/50"
            />
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="px-6 py-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p variants={fadeUp} className="font-jost text-xs tracking-[0.25em] uppercase text-ora-gold mb-6">
              Notre Vision
            </motion.p>
            <motion.p variants={fadeUp} className="font-cormorant text-3xl font-light text-white mb-6 leading-snug" style={{ fontFamily: 'var(--font-cormorant)' }}>
              &ldquo;Bonapriso méritait un espace à la hauteur de ses ambitions.&rdquo;
            </motion.p>
            <motion.p variants={fadeUp} className="font-jost text-sm text-ora-muted leading-relaxed">
              ORA Wellness est né d&apos;un constat simple : Douala, ville dynamique et cosmopolite, manquait d&apos;un véritable complexe wellness haut de gamme. Un espace où expatriés et professionnels locaux pourraient vivre une expérience de bien-être comparable aux meilleures adresses mondiales — sans quitter la capitale économique camerounaise.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="aspect-[4/5] w-full"
              style={{ background: 'linear-gradient(135deg, #141414 0%, #2D5A27 50%, #C4A355 100%)' }}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 max-w-3xl"
        >
          <p className="font-jost text-sm text-ora-muted leading-relaxed mb-6">
            Inauguré à Rue Njo-Njo, dans le quartier prisé de Bonapriso, ORA Wellness a rapidement conquis le cœur de Douala. Le bouche-à-oreille et les réseaux sociaux ont fait le reste : viral sur TikTok sous l&apos;appellation &ldquo;le meilleur gym du Cameroun&rdquo;, notre complexe est devenu une référence incontournable pour quiconque refuse de faire des compromis sur sa santé et son style de vie.
          </p>
          <p className="font-jost text-sm text-ora-muted leading-relaxed">
            Aujourd&apos;hui, ORA Wellness réunit sous un même toit quatre univers complémentaires : un gym d&apos;exception, un spa luxueux, un studio Pilates et un café-restaurant dont l&apos;ambiance festive le soir en a fait une destination à part entière. Chaque espace a été pensé pour offrir une expérience cohérente, raffinée et inoubliable.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="px-6 py-24" style={{ background: '#0D0D0D' }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Nos Piliers"
            title="Ce qui nous définit"
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-6 border border-white/10 group-hover:border-opacity-0 transition-all duration-300"
                  style={{ background: `${v.color}18` }}
                >
                  <v.icon size={18} style={{ color: v.color }} />
                </div>
                <h3
                  className="font-cormorant text-2xl font-light text-white mb-3"
                  style={{ fontFamily: 'var(--font-cormorant)', color: v.color }}
                >
                  {v.title}
                </h3>
                <p className="font-jost text-sm text-ora-muted leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="L'Équipe"
          title="Les visages d'ORA"
          subtitle="Des professionnels passionnés, réunis autour d'une même ambition : votre excellence."
          align="center"
          className="mb-16"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="group"
            >
              <div
                className="aspect-[3/4] w-full mb-5 transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ background: member.gradient }}
              />
              <h4 className="font-cormorant text-xl text-white mb-0.5" style={{ fontFamily: 'var(--font-cormorant)' }}>
                {member.name}
              </h4>
              <p className="font-jost text-xs text-ora-gold tracking-wider uppercase mb-3">{member.role}</p>
              <p className="font-jost text-xs text-ora-muted leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Address & Socials */}
      <section className="px-6 py-24" style={{ background: 'linear-gradient(180deg, #0D0D0D 0%, #141414 100%)' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-8">Nous Trouver</p>
            <div className="flex items-start gap-4 mb-6">
              <MapPin size={18} className="text-ora-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-jost text-sm text-white mb-1">{SITE_SETTINGS.address}</p>
                <p className="font-jost text-xs text-ora-muted">Quartier Bonapriso, Douala, Cameroun</p>
              </div>
            </div>
            <div
              className="w-full aspect-video bg-ora-charcoal border border-white/10 flex items-center justify-center flex-col gap-3 mt-6"
            >
              <MapPin size={28} className="text-ora-gold/50" />
              <p className="font-jost text-xs text-ora-muted">Rue Njo-Njo, Bonapriso</p>
              <a
                href="https://maps.google.com/?q=Bonapriso+Douala+Cameroun"
                target="_blank"
                rel="noopener noreferrer"
                className="font-jost text-xs text-ora-gold hover:underline flex items-center gap-1.5 mt-1"
              >
                Voir sur Google Maps <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-jost text-xs tracking-[0.3em] uppercase text-ora-gold mb-8">Nous Suivre</p>
            <div className="space-y-4 mb-10">
              <a
                href="https://instagram.com/ora.cameroon"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-ora-gold transition-colors">
                  <Instagram size={18} className="text-white group-hover:text-ora-gold transition-colors" />
                </div>
                <div>
                  <p className="font-jost text-sm text-white group-hover:text-ora-gold transition-colors">@ora.cameroon</p>
                  <p className="font-jost text-xs text-ora-muted">Instagram</p>
                </div>
              </a>
              <a
                href={`https://wa.me/${SITE_SETTINGS.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-ora-green transition-colors">
                  <span className="text-white group-hover:text-ora-green text-sm font-bold transition-colors">W</span>
                </div>
                <div>
                  <p className="font-jost text-sm text-white group-hover:text-ora-green transition-colors">{SITE_SETTINGS.whatsapp}</p>
                  <p className="font-jost text-xs text-ora-muted">WhatsApp</p>
                </div>
              </a>
            </div>
            <Button variant="primary" href="/contact" size="md">
              Nous Contacter
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
