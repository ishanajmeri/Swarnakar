exports.up = function(knex) {
  return Promise.all([
    knex.schema
      .createTable('category', table => {
        table.increments('id');
        table.string('title');
        table.string('avatar');
        table.string('cover');
        table.string('description');
        table.boolean('is_hidden').defaultTo(false);
        table.integer('level');
        table
          .integer('category_id')
          .unsigned()
          .references('id')
          .inTable('category')
          .onDelete('CASCADE');
        table.timestamps(false, true);
      })
      .createTable('category_listing', table => {
        table.increments();
        table
          .integer('listing_id')
          .unsigned()
          .references('id')
          .inTable('listing')
          .onDelete('CASCADE');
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
  return Promise.all([knex.schema.dropTable('category_listing'), knex.schema.dropTable('category')]);
};
