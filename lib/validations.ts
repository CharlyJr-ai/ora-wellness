import { z } from 'zod'

// ==================== BOOKING FORM ====================

export const bookingSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Le prénom doit contenir au moins 2 caractères')
    .max(50, 'Le prénom est trop long'),
  lastName: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom est trop long'),
  email: z
    .string()
    .email('Adresse email invalide')
    .max(100, 'Email trop long'),
  phone: z
    .string()
    .min(8, 'Numéro de téléphone invalide')
    .max(20, 'Numéro trop long')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Format de téléphone invalide'),
  service: z
    .string()
    .min(1, 'Veuillez sélectionner un service'),
  date: z
    .string()
    .min(1, 'Veuillez sélectionner une date')
    .refine((val) => {
      const selectedDate = new Date(val)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return selectedDate >= today
    }, 'La date doit être aujourd\'hui ou dans le futur'),
  time: z
    .string()
    .min(1, 'Veuillez sélectionner un créneau horaire'),
  participants: z
    .number()
    .min(1, 'Au moins 1 participant requis')
    .max(20, 'Maximum 20 participants'),
  notes: z
    .string()
    .max(500, 'Message trop long (maximum 500 caractères)')
    .optional(),
})

export type BookingFormValues = z.infer<typeof bookingSchema>

// ==================== CONTACT FORM ====================

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Le prénom doit contenir au moins 2 caractères')
    .max(50, 'Le prénom est trop long'),
  lastName: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom est trop long'),
  email: z
    .string()
    .email('Adresse email invalide')
    .max(100, 'Email trop long'),
  phone: z
    .string()
    .max(20, 'Numéro trop long')
    .regex(/^[\d\s\+\-\(\)]*$/, 'Format de téléphone invalide')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .min(1, 'Veuillez sélectionner un sujet'),
  message: z
    .string()
    .min(10, 'Votre message doit contenir au moins 10 caractères')
    .max(1000, 'Message trop long (maximum 1000 caractères)'),
})

export type ContactFormValues = z.infer<typeof contactSchema>

// ==================== NEWSLETTER ====================

export const newsletterSchema = z.object({
  email: z
    .string()
    .email('Adresse email invalide')
    .max(100, 'Email trop long'),
  firstName: z
    .string()
    .min(2, 'Prénom trop court')
    .max(50, 'Prénom trop long')
    .optional()
    .or(z.literal('')),
})

export type NewsletterFormValues = z.infer<typeof newsletterSchema>

// ==================== MEMBERSHIP SIGNUP ====================

export const membershipSignupSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Le prénom doit contenir au moins 2 caractères')
    .max(50, 'Le prénom est trop long'),
  lastName: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom est trop long'),
  email: z
    .string()
    .email('Adresse email invalide')
    .max(100, 'Email trop long'),
  phone: z
    .string()
    .min(8, 'Numéro de téléphone invalide')
    .max(20, 'Numéro trop long')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Format de téléphone invalide'),
  plan: z.enum(['essential', 'premium', 'elite'], {
    errorMap: () => ({ message: 'Veuillez sélectionner un plan' }),
  }),
  startDate: z
    .string()
    .min(1, 'Veuillez sélectionner une date de début'),
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, 'Vous devez accepter les conditions générales'),
})

export type MembershipSignupValues = z.infer<typeof membershipSignupSchema>

// ==================== TABLE RESERVATION ====================

export const tableReservationSchema = z.object({
  firstName: z
    .string()
    .min(2, 'Le prénom est requis')
    .max(50),
  lastName: z
    .string()
    .min(2, 'Le nom est requis')
    .max(50),
  email: z
    .string()
    .email('Email invalide')
    .max(100),
  phone: z
    .string()
    .min(8, 'Numéro requis')
    .max(20)
    .regex(/^[\d\s\+\-\(\)]+$/),
  date: z
    .string()
    .min(1, 'Date requise'),
  time: z
    .string()
    .min(1, 'Heure requise'),
  guests: z
    .number()
    .min(1, 'Minimum 1 personne')
    .max(20, 'Maximum 20 personnes'),
  occasion: z
    .string()
    .optional(),
  requests: z
    .string()
    .max(300, 'Message trop long')
    .optional(),
})

export type TableReservationValues = z.infer<typeof tableReservationSchema>
