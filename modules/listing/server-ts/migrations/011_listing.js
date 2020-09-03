exports.up = function(knex) {
  return Promise.all([
    knex.schema
      .createTable('listing', table => {
        table.increments('id');
        table
          .integer('user_id')
          .unsigned()
          .references('id')
          .inTable('user')
          .onDelete('CASCADE');
        table.string('title');
        table.string('youtube_url');
        table.string('sku');
        table.integer('inventory_count');
        table.boolean('is_quantity_fixed');
        table.boolean('is_featured');
        table.boolean('is_daily_deal');
        table.boolean('is_discount');
        table.boolean('is_ring');
        table.boolean('is_pooja');
        table.boolean('is_lab_certificate');
        table.boolean('is_ring_size');
        table.boolean('is_order_options').defaultTo(false);
        table.boolean('is_new');
        table.string('description');
        table.boolean('is_active').defaultTo(true);
        table.timestamps(false, true);
      })
      .createTable('listing_image', table => {
        table.increments();
        table
          .integer('listing_id')
          .unsigned()
          .references('id')
          .inTable('listing')
          .onDelete('CASCADE');
        table.string('image_url');
        table.timestamps(false, true);
      })
      .createTable('listing_info', table => {
        table.increments();
        table
          .integer('listing_id')
          .unsigned()
          .references('id')
          .inTable('listing')
          .onDelete('CASCADE');
        table.string('origin');
        table.float('weight_in_caret');
        table.float('weight_in_ratti');
        table.float('weight_in_gram');
        table.string('color');
        table.string('benefits');
        table.string('quality');
        table.string('shape');
        table.string('mantra');
        table.string('size');
        table.timestamps(false, true);
      })
      .createTable('listing_cost', table => {
        table.increments();
        table
          .integer('listing_id')
          .unsigned()
          .references('id')
          .inTable('listing')
          .onDelete('CASCADE');
        table.float('cost');
        table.float('daily_discount');
        table.timestamps(false, true);
      })
      .createTable('listing_bookmark', table => {
        table.increments();
        table
          .integer('user_id')
          .unsigned()
          .references('id')
          .inTable('user')
          .onDelete('CASCADE');
        table
          .integer('listing_id')
          .unsigned()
          .references('id')
          .inTable('listing')
          .onDelete('CASCADE');
        table.timestamps(false, true);
      })
  ]);
};
exports.down = function(knex) {
  return Promise.all([
    knex.schema.dropTable('listing'),
    knex.schema.dropTable('listing_image'),
    knex.schema.dropTable('listing_cost'),
    knex.schema.dropTable('listing_bookmark'),
    knex.schema.dropTable('listing_info')
  ]);
};
