// Metal colours, in two tiers like sizes:
//   color         - the colours on offer, e.g. gold or rose gold
//   listing_color - the colours a particular listing is offered in
exports.up = async function(knex) {
  await knex.schema.createTable('color', table => {
    table.increments('id');
    table.string('code').unique();
    table.string('name');
    table.string('hex');
    table.integer('sort_order').defaultTo(0);
    table.timestamps(false, true);
  });

  await knex.schema.createTable('listing_color', table => {
    table.increments('id');
    table
      .integer('listing_id')
      .unsigned()
      .references('id')
      .inTable('listing')
      .onDelete('CASCADE');
    table
      .integer('color_id')
      .unsigned()
      .references('id')
      .inTable('color')
      .onDelete('CASCADE');
    table.boolean('is_default').defaultTo(false);
    table.boolean('is_active').defaultTo(true);
    table.unique(['listing_id', 'color_id']);
    table.timestamps(false, true);
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTable('listing_color');
  await knex.schema.dropTable('color');
};
