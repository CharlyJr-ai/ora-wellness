export default {
  name: 'testimonial',
  title: 'Témoignage',
  type: 'document',
  fields: [
    { name: 'author', title: 'Nom du client', type: 'string' },
    { name: 'role', title: 'Rôle (ex: Membre ORA Premium)', type: 'string' },
    {
      name: 'service',
      title: 'Service utilisé',
      type: 'string',
      options: { list: ['gym', 'spa', 'pilates', 'cafe', 'general'] },
    },
    { name: 'quote', title: 'Citation (FR)', type: 'text' },
    { name: 'quoteEn', title: 'Quote (EN)', type: 'text' },
    {
      name: 'rating',
      title: 'Note /5',
      type: 'number',
      validation: (Rule: { min: (n: number) => { max: (n: number) => unknown } }) =>
        Rule.min(1).max(5),
    },
    { name: 'photo', title: 'Photo (optionnel)', type: 'image', options: { hotspot: true } },
    { name: 'featured', title: 'Mis en avant ?', type: 'boolean', initialValue: false },
    { name: 'date', title: 'Date du témoignage', type: 'date' },
  ],
  orderings: [
    { title: 'Date récente', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
}
