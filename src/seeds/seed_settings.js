exports.seed = async function(knex) {
  await knex('settings').del();
  await knex('settings').insert([
    { key: 'gym_name', value: 'Power Gym' },
    { key: 'logo_url', value: 'https://yourcdn.com/logo.png' },
    { key: 'contact_email', value: 'info@powergym.com' },
    { key: 'opening_hours', value: 'Mon-Sun: 6am - 10pm' }
  ]);
};
