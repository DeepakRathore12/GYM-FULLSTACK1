exports.up = function(knex) {
  return knex.schema.createTable('payments', function(table) {
    table.increments('id').primary();
    table.integer('member_id').unsigned().notNullable().references('id').inTable('members').onDelete('CASCADE');
    table.decimal('amount', 10, 2).notNullable();
    table.string('method'); // e.g., cash, card, upi, etc.
    table.date('payment_date').notNullable();
    table.string('reference'); // For transaction ID/number
    table.text('notes');
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('payments');
};
