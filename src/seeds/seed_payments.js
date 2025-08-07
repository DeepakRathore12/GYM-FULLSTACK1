exports.seed = async function(knex) {
  await knex('payments').del();

  // Find members by email (match with your members seed)
  const john = await knex('members').where({ email: 'john@example.com' }).first();
  const jane = await knex('members').where({ email: 'jane@example.com' }).first();

  // Insert payments only if members exist
  const payments = [];
  if (john) {
    payments.push({
      member_id: john.id,
      amount: 29.99,
      method: 'cash',
      payment_date: '2024-08-01',
      reference: 'RCPT-0001',
      notes: 'August payment'
    });
  }
  if (jane) {
    payments.push({
      member_id: jane.id,
      amount: 79.99,
      method: 'card',
      payment_date: '2024-07-01',
      reference: 'RCPT-0002',
      notes: 'Quarterly payment'
    });
  }

  if (payments.length) {
    await knex('payments').insert(payments);
  }
};
