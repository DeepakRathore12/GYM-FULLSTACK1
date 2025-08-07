exports.seed = async function(knex) {
  await knex('bookings').del();

  // Find members and classes by email/name
  const john = await knex('members').where({ email: 'john@example.com' }).first();
  const jane = await knex('members').where({ email: 'jane@example.com' }).first();
  const yoga = await knex('classes').where({ name: 'Morning Yoga' }).first();
  const hiit = await knex('classes').where({ name: 'HIIT Workout' }).first();

  const bookings = [];
  if (john && yoga) {
    bookings.push({
      member_id: john.id,
      class_id: yoga.id,
      status: 'booked'
    });
  }
  if (jane && hiit) {
    bookings.push({
      member_id: jane.id,
      class_id: hiit.id,
      status: 'booked'
    });
  }
  if (john && hiit) {
    bookings.push({
      member_id: john.id,
      class_id: hiit.id,
      status: 'booked'
    });
  }

  if (bookings.length) {
    await knex('bookings').insert(bookings);
  }
};
