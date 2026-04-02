export default {
  name: 'menuItem',
  title: 'Élément du Menu',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nom (FR)', type: 'string' },
    { name: 'nameEn', title: 'Name (EN)', type: 'string' },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'reference',
      to: [{ type: 'menuCategory' }],
    },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'price', title: 'Prix (FCFA)', type: 'number' },
    { name: 'image', title: 'Photo', type: 'image', options: { hotspot: true } },
    {
      name: 'dietary',
      title: 'Régimes alimentaires',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Végétarien', value: 'vegetarian' },
          { title: 'Vegan', value: 'vegan' },
          { title: 'Sans Gluten', value: 'gluten-free' },
          { title: 'Sans Lactose', value: 'dairy-free' },
          { title: 'Épicé', value: 'spicy' },
          { title: 'Signature', value: 'signature' },
          { title: 'Halal', value: 'halal' },
        ],
      },
    },
    { name: 'available', title: 'Disponible ?', type: 'boolean', initialValue: true },
    { name: 'featured', title: 'À la une ?', type: 'boolean', initialValue: false },
    { name: 'order', title: "Ordre d'affichage", type: 'number' },
  ],
  orderings: [
    { title: 'Ordre', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Prix croissant', name: 'priceAsc', by: [{ field: 'price', direction: 'asc' }] },
  ],
}
