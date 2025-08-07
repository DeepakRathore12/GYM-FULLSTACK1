exports.up = function(knex) {
  return knex.schema.createTable('memberships', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.integer('duration').notNullable(); // Duration in months
    table.text('description');
    table.boolean('active').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('memberships');
};
