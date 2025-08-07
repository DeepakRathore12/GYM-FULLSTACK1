exports.up = function(knex) {
  return knex.schema.createTable('classes', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.text('description');
    table.string('trainer_name');
    table.timestamp('start_time').notNullable();
    table.timestamp('end_time').notNullable();
    table.integer('capacity');
    table.boolean('active').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('classes');
};
