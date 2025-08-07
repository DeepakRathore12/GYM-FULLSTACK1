exports.seed = async function(knex) {
  await knex('notifications').del();

  // Get a member for example notification
  const john = await knex('members').where({ email: 'john@example.com' }).first();

  const notifications = [];
  if (john) {
    notifications.push({
      member_id: john.id,
      title: 'Welcome!',
      message: 'Thank you for joining Power Gym. Stay strong!',
      type: 'info',
      read: false
    });
  }
  notifications.push({
    title: 'Holiday Notice',
    message: 'The gym will be closed on Independence Day.',
    type: 'alert',
    read: false
  });

  if (notifications.length) {
    await knex('notifications').insert(notifications);
  }
};
