export default {
  name: 'menuCategory',
  title: 'Catégorie Menu',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nom (FR)', type: 'string' },
    { name: 'nameEn', title: 'Name (EN)', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
    { name: 'description', title: 'Description courte', type: 'string' },
    { name: 'order', title: "Ordre d'affichage", type: 'number' },
  ],
  orderings: [
    { title: 'Ordre', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
}
