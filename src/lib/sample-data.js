export const samplePeople = [
  {
    id: '1',
    name: 'Maria da Silva',
    age: 65,
    life_expectancy: 85,
    proximity_level: 'very_close',
    start_meeting_year: 1990,
    photo: '',
    meetings: [
      {
        place: 'Casa da Maria',
        frequency: 'weekly',
        times_per_frequency: 2,
        total_meetings: 156,
      },
      {
        place: 'Almoço de domingo',
        frequency: 'weekly',
        times_per_frequency: 1,
        total_meetings: 78,
      },
    ],
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
    created_by: 'demo@yomei.app',
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    age: 32,
    life_expectancy: 85,
    proximity_level: 'very_close',
    start_meeting_year: 2019,
    photo: '',
    meetings: [
      {
        place: 'Academia',
        frequency: 'weekly',
        times_per_frequency: 3,
        total_meetings: 156,
      },
      {
        place: 'Restaurante Favorito',
        frequency: 'monthly',
        times_per_frequency: 1,
        total_meetings: 24,
      },
    ],
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
    created_by: 'demo@yomei.app',
  },
];
