export default {
  name: 'classSchedule',
  title: 'Planning Cours',
  type: 'document',
  fields: [
    { name: 'className', title: 'Nom du cours', type: 'string' },
    {
      name: 'instructor',
      title: 'Instructeur',
      type: 'reference',
      to: [{ type: 'teamMember' }],
    },
    {
      name: 'dayOfWeek',
      title: 'Jour de la semaine',
      type: 'string',
      options: {
        list: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
      },
    },
    { name: 'startTime', title: 'Heure de début (HH:MM)', type: 'string' },
    { name: 'duration', title: 'Durée (minutes)', type: 'number' },
    { name: 'maxParticipants', title: 'Capacité maximale', type: 'number' },
    {
      name: 'level',
      title: 'Niveau',
      type: 'string',
      options: { list: ['Débutant', 'Intermédiaire', 'Avancé', 'Tous niveaux'] },
    },
    {
      name: 'type',
      title: 'Type de cours',
      type: 'string',
      options: { list: ['mat', 'reformer', 'barre', 'hiit', 'yoga', 'stretch'] },
    },
    { name: 'active', title: 'Actif ?', type: 'boolean', initialValue: true },
  ],
  orderings: [
    { title: 'Jour puis heure', name: 'dayTime', by: [{ field: 'dayOfWeek', direction: 'asc' }, { field: 'startTime', direction: 'asc' }] },
  ],
}
