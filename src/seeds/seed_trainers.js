exports.seed = async function(knex) {
  await knex('trainers').del();

  await knex('trainers').insert([
    {
      name: 'Alice Trainer',
      email: 'alice.trainer@example.com',
      phone: '1111111111',
      bio: 'Expert in yoga and pilates.',
      specialty: 'Yoga',
      active: true,
    },
    {
      name: 'Bob Coach',
      email: 'bob.coach@example.com',
      phone: '2222222222',
      bio: 'Strength and conditioning coach.',
      specialty: 'Strength',
      active: true,
    },
  ]);
};
