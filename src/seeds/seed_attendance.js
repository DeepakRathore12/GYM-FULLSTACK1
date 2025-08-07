exports.seed = async function(knex) {
  await knex('attendance').del();

  // Find members by email
  const john = await knex('members').where({ email: 'john@example.com' }).first();
  const jane = await knex('members').where({ email: 'jane@example.com' }).first();

  const attendance = [];
  if (john) {
    attendance.push({
      member_id: john.id,
      date: '2024-08-05',
      check_in: '2024-08-05 07:10:00',
      check_out: '2024-08-05 08:15:00',
      status: 'present'
    });
  }
  if (jane) {
    attendance.push({
      member_id: jane.id,
      date: '2024-08-05',
      check_in: '2024-08-05 07:20:00',
      check_out: '2024-08-05 08:05:00',
      status: 'present'
    });
  }
  if (attendance.length) {
    await knex('attendance').insert(attendance);
  }
};
