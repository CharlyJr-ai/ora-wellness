// ==================== CORE ENTITIES ====================

export interface Service {
  id: string
  slug: string
  name: string
  nameEn?: string
  category: 'gym' | 'spa' | 'pilates' | 'cafe'
  description: string
  shortDescription: string
  price: number
  priceUnit: 'session' | 'month' | 'item' | 'hour'
  duration?: number // minutes
  image?: string
  featured: boolean
  available: boolean
}

export interface Membership {
  id: string
  slug: string
  name: string
  tier: 'essential' | 'premium' | 'elite'
  price: number
  billingPeriod: 'monthly' | 'quarterly' | 'annual'
  color: string
  highlighted: boolean
  features: string[]
  notIncluded?: string[]
  cta: string
}

export interface MenuItem {
  id: string
  name: string
  nameFr: string
  description: string
  price: number
  category: string
  categorySlug: string
  tags: DietaryTag[]
  available: boolean
  featured: boolean
  image?: string
}

export type DietaryTag = 'vegan' | 'vegetarian' | 'gluten-free' | 'dairy-free' | 'spicy' | 'signature'

export interface MenuCategory {
  id: string
  slug: string
  name: string
  nameFr: string
  description?: string
  order: number
}

export interface ClassSchedule {
  id: string
  className: string
  instructor: string
  dayOfWeek: number // 0 = Sunday, 1 = Monday, etc.
  startTime: string // "HH:MM"
  endTime: string
  duration: number // minutes
  capacity: number
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  type: 'mat' | 'reformer' | 'barre' | 'hiit' | 'yoga' | 'stretch'
}

export interface Testimonial {
  id: string
  name: string
  service: string
  rating: number
  quote: string
  quoteFr?: string
  date: string
  verified: boolean
  avatar?: string
}

export interface GalleryItem {
  id: string
  alt: string
  category: 'gym' | 'spa' | 'pilates' | 'cafe' | 'events'
  image?: string
  gradientFallback: string
  featured: boolean
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  specialties?: string[]
  image?: string
  socials?: {
    instagram?: string
    linkedin?: string
  }
}

// ==================== NAVIGATION ====================

export interface NavLink {
  label: string
  labelFr: string
  href: string
  submenu?: NavLink[]
}

// ==================== FORMS ====================

export interface BookingFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  participants: number
  notes?: string
}

export interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  subject: string
  message: string
}

export interface NewsletterFormData {
  email: string
  firstName?: string
}

// ==================== SITE SETTINGS ====================

export interface SiteSettings {
  siteName: string
  tagline: string
  taglineEn: string
  address: string
  phone: string
  whatsapp: string
  email: string
  instagram: string
  tiktok: string
  openingHours: OpeningHours
}

export interface OpeningHours {
  gym: DepartmentHours
  spa: DepartmentHours
  pilates: DepartmentHours
  cafe: DepartmentHours
}

export interface DepartmentHours {
  weekdays: string
  saturday: string
  sunday: string
}

// ==================== API RESPONSES ====================

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// ==================== STATS ====================

export interface StatItem {
  value: number | string
  label: string
  suffix?: string
  isText?: boolean
}

// ==================== FAQ ====================

export interface FaqItem {
  question: string
  answer: string
  category?: string
}

// ==================== PRICE OPTIONS ====================

export interface PricingOption {
  label: string
  price: number
  unit: string
  description?: string
}
