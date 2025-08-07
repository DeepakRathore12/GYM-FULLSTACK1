exports.up = function(knex) {
  return knex.schema.createTable('trainers', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('email').unique();
    table.string('phone');
    table.text('bio');
    table.string('specialty');
    table.boolean('active').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('trainers');
};
