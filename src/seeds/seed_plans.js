exports.seed = async function(knex) {
  await knex('plans').del();

  await knex('plans').insert([
    {
      name: 'Monthly Plan',
      description: 'Access to all gym facilities for a month.',
      price: 30.00,
      duration: 1,
      active: true,
    },
    {
      name: 'Quarterly Plan',
      description: 'Access to all facilities for 3 months, 5% discount.',
      price: 85.50,
      duration: 3,
      active: true,
    },
    {
      name: 'Annual Plan',
      description: 'Best value, 12 months unlimited access.',
      price: 299.99,
      duration: 12,
      active: true,
    },
  ]);
};
