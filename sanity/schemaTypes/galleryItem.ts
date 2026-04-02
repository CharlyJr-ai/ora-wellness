export default {
  name: 'galleryItem',
  title: 'Galerie',
  type: 'document',
  fields: [
    { name: 'title', title: 'Titre', type: 'string' },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: 'Gym', value: 'gym' },
          { title: 'Spa', value: 'spa' },
          { title: 'Pilates', value: 'pilates' },
          { title: 'Café', value: 'cafe' },
          { title: 'Événements', value: 'events' },
          { title: 'Extérieur', value: 'exterior' },
        ],
      },
    },
    { name: 'featured', title: 'En avant-plan ?', type: 'boolean', initialValue: false },
    { name: 'order', title: "Ordre d'affichage", type: 'number' },
  ],
  orderings: [
    { title: 'Ordre', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
}
