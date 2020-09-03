exports.up = function(knex) {
  return Promise.all([
    knex.schema.createTable('home_banner', table => {
      table.increments();
      table.string('title');
      table.string('link');
      table.string('label');
      table.string('image_url');
      table.timestamps(false, true);
    })
  ]);
};

exports.down = function(knex) {
  return Promise.all([knex.schema.dropTable('home_banner')]);
};
