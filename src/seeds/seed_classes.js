exports.seed = async function(knex) {
  await knex('classes').del();

  await knex('classes').insert([
    {
      name: 'Morning Yoga',
      description: 'Start your day with energy.',
      trainer_name: 'Alice',
      start_time: '2024-08-05 07:00:00',
      end_time: '2024-08-05 08:00:00',
      capacity: 15,
      active: true,
    },
    {
      name: 'HIIT Workout',
      description: 'High intensity interval training.',
      trainer_name: 'Bob',
      start_time: '2024-08-05 18:00:00',
      end_time: '2024-08-05 19:00:00',
      capacity: 20,
      active: true,
    },
  ]);
};
