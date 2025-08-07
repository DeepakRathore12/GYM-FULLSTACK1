exports.up = function(knex) {
  return knex.schema.createTable('bookings', function(table) {
    table.increments('id').primary();
    table.integer('member_id').unsigned().notNullable().references('id').inTable('members').onDelete('CASCADE');
    table.integer('class_id').unsigned().notNullable().references('id').inTable('classes').onDelete('CASCADE');
    table.timestamp('booking_time').defaultTo(knex.fn.now());
    table.string('status').defaultTo('booked'); // booked/cancelled/attended/etc.
    table.timestamps(true, true);

    table.unique(['member_id', 'class_id']); // Prevent double-booking same class for same member
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('bookings');
};
