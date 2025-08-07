exports.up = function(knex) {
  return knex.schema.createTable('attendance', function(table) {
    table.increments('id').primary();
    table.integer('member_id').unsigned().notNullable().references('id').inTable('members').onDelete('CASCADE');
    table.date('date').notNullable();
    table.timestamp('check_in').notNullable();
    table.timestamp('check_out');
    table.string('status').defaultTo('present'); // present/absent/late etc.
    table.timestamps(true, true);

    table.unique(['member_id', 'date']); // Prevent double-marking for a day
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('attendance');
};
