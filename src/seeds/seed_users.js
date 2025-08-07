const bcrypt = require('bcrypt');

exports.seed = async function(knex) {
  await knex('users').del();

  const passwordHash = await bcrypt.hash('admin123', 10);

  await knex('users').insert([
    {
      name: 'Super Admin',
      email: 'admin@powergym.com',
      password: passwordHash,
      role: 'admin',
      active: true
    },
    {
      name: 'Trainer Tom',
      email: 'trainer@powergym.com',
      password: await bcrypt.hash('trainer123', 10),
      role: 'trainer',
      active: true
    },
    {
      name: 'Staff Sally',
      email: 'staff@powergym.com',
      password: await bcrypt.hash('staff123', 10),
      role: 'staff',
      active: true
    }
  ]);
};
