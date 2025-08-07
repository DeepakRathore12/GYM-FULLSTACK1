exports.up = function(knex) {
  return knex.schema.createTable('notifications', function(table) {
    table.increments('id').primary();
    table.integer('member_id').unsigned().references('id').inTable('members').onDelete('CASCADE');
    table.string('title').notNullable();
    table.text('message').notNullable();
    table.string('type').defaultTo('info'); // info, warning, alert, etc.
    table.boolean('read').defaultTo(false);
    table.timestamp('sent_at').defaultTo(knex.fn.now());
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('notifications');
};
