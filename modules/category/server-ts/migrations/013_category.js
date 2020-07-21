exports.up = function(knex) {
  return Promise.all([
    knex.schema
      .createTable('category', table => {
        table.increments('id');
        table.string('title');
        table.string('avatar');
        table.string('cover');
        table.string('description');
        table
        .integer('category_id')
        .unsigned()
        .references('id')
        .inTable('category')
        .onDelete('CASCADE');
        table.timestamps(false, true);
      })
  ]);
};

exports.down = function(knex) {
  return Promise.all([knex.schema.dropTable('category')]);
};