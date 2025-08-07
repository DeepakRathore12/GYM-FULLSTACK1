exports.seed = async function(knex) {
  await knex('memberships').del();

  await knex('memberships').insert([
    {
      name: 'Standard',
      price: 29.99,
      duration: 1,
      description: 'Basic monthly membership',
      active: true,
    },
    {
      name: 'Premium',
      price: 79.99,
      duration: 3,
      description: '3-month premium plan with perks',
      active: true,
    },
    {
      name: 'Annual',
      price: 249.99,
      duration: 12,
      description: 'Best value, paid annually',
      active: true,
    },
  ]);
};
