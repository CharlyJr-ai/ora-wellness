export default {
  name: 'teamMember',
  title: 'Membre de l\'Équipe',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nom complet', type: 'string' },
    { name: 'role', title: 'Poste / Rôle', type: 'string' },
    {
      name: 'department',
      title: 'Département',
      type: 'string',
      options: { list: ['gym', 'spa', 'pilates', 'cafe', 'management'] },
    },
    { name: 'bio', title: 'Biographie courte', type: 'text' },
    { name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } },
    { name: 'order', title: "Ordre d'affichage", type: 'number' },
    { name: 'active', title: 'Actif ?', type: 'boolean', initialValue: true },
  ],
  orderings: [
    { title: 'Ordre', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
}
