export default {
  name: 'siteSettings',
  title: 'Paramètres du Site',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'siteName', title: 'Nom du site', type: 'string', initialValue: 'ORA Wellness' },
    { name: 'tagline', title: 'Tagline (FR)', type: 'string' },
    { name: 'taglineEn', title: 'Tagline (EN)', type: 'string' },
    { name: 'address', title: 'Adresse', type: 'text' },
    { name: 'phone', title: 'Téléphone', type: 'string' },
    { name: 'whatsapp', title: 'WhatsApp (avec indicatif)', type: 'string' },
    { name: 'email', title: 'Email de contact', type: 'string' },
    { name: 'instagram', title: 'Instagram URL', type: 'url' },
    { name: 'tiktok', title: 'TikTok URL', type: 'url' },
    {
      name: 'openingHours',
      title: 'Horaires d\'ouverture',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'department', title: 'Département', type: 'string' },
            { name: 'weekdays', title: 'Lun–Ven', type: 'string' },
            { name: 'saturday', title: 'Samedi', type: 'string' },
            { name: 'sunday', title: 'Dimanche', type: 'string' },
          ],
        },
      ],
    },
    { name: 'heroVideo', title: 'URL Vidéo Hero (optionnel)', type: 'url' },
    { name: 'heroImage', title: 'Image Hero (fallback)', type: 'image', options: { hotspot: true } },
    {
      name: 'promoBanner',
      title: 'Bandeau promotionnel',
      type: 'object',
      fields: [
        { name: 'active', title: 'Activer le bandeau ?', type: 'boolean', initialValue: false },
        { name: 'text', title: 'Texte (FR)', type: 'string' },
        { name: 'textEn', title: 'Texte (EN)', type: 'string' },
        { name: 'link', title: 'Lien CTA', type: 'string' },
        { name: 'linkLabel', title: 'Label du lien', type: 'string' },
      ],
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text' },
        { name: 'ogImage', title: 'OG Image', type: 'image' },
      ],
    },
  ],
}
