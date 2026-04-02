export default {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nom du service', type: 'string' },
    { name: 'nameEn', title: 'Name (English)', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: { list: ['gym', 'spa', 'pilates', 'cafe'] },
    },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'shortDescription', title: 'Courte description', type: 'string' },
    { name: 'duration', title: 'Durée (minutes)', type: 'number' },
    { name: 'price', title: 'Prix (FCFA)', type: 'number' },
    {
      name: 'priceUnit',
      title: 'Unité de prix',
      type: 'string',
      options: { list: ['session', 'month', 'item', 'hour'] },
    },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    { name: 'featured', title: 'Mis en avant ?', type: 'boolean', initialValue: false },
    { name: 'available', title: 'Disponible ?', type: 'boolean', initialValue: true },
    { name: 'order', title: "Ordre d'affichage", type: 'number' },
  ],
  orderings: [
    { title: 'Ordre', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Catégorie', name: 'categoryAsc', by: [{ field: 'category', direction: 'asc' }] },
  ],
}
