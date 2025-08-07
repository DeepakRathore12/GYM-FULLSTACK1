exports.seed = async function(knex) {
  await knex('members').del();

  await knex('members').insert([
    {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      dob: '1990-01-01',
      address: '123 Main St',
      membership_start: '2024-08-01',
      membership_end: '2025-08-01',
    },
    {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '9876543210',
      dob: '1992-05-15',
      address: '456 Oak Ave',
      membership_start: '2024-07-01',
      membership_end: '2025-07-01',
    },
  ]);
};
