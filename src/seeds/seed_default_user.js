const bcrypt = require('bcrypt');

exports.seed = async function(knex) {
  const user = await knex('users').where({ email: 'admin@example.com' }).first();
  if (!user) {
    await knex('users').insert([
      {
        email: 'admin@example.com',
        password: await bcrypt.hash('adminpassword', 10),
        name: 'Default Admin',
      },
    ]);
  }
};
