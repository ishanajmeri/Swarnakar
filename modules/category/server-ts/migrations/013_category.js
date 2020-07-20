exports.up = function(knex) {
  return Promise.all([
    knex.schema
      .createTable('category', table => {
        table.increments('id');
        table.string('title');
        table.string('avatar');
        table.string('cover');
        table.string('description');
        table.timestamps(false, true);
      })
      .createTable('sub_category', table => {
        table.increments('id');
        table
          .integer('category_id')
          .unsigned()
          .references('id')
          .inTable('category')
          .onDelete('CASCADE');
        table.string('title');
        table.string('avatar');
        table.string('cover');
        table.string('description');
        table.timestamps(false, true);
      })
      .createTable('sub_sub_category', table => {
        table.increments('id');
        table
          .integer('sub_category_id')
          .unsigned()
          .references('id')
          .inTable('sub_category')
          .onDelete('CASCADE');
        table.string('title');
        table.string('avatar');
        table.string('cover');
        table.string('description');
        table.timestamps(false, true);
      })
  ]);
};

exports.down = function(knex) {
  return Promise.all([knex.schema.dropTable('sub_sub_category'), knex.schema.dropTable('sub_category'), knex.schema.dropTable('category')]);
};