exports.up = function(knex) {
  return knex.schema.createTable('members', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('email').unique();
    table.string('phone');
    table.date('dob');
    table.string('address');
    table.date('membership_start');
    table.date('membership_end');
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('members');
};
