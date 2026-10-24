// Sizes are modelled in three tiers:
//   size_chart   - one sizing system, e.g. Indian ring sizes or bangle sizes
//   size         - the sizes within a chart, e.g. ring size 14
//   listing_size - the sizes a particular listing is offered in, with the
//                  surcharge and stock for each
// A listing points at the chart it is sized by; a listing with no chart is
// one size.
exports.up = async function(knex) {
  await knex.schema.createTable('size_chart', table => {
    table.increments('id');
    table
      .integer('category_id')
      .unsigned()
      .references('id')
      .inTable('category')
      .onDelete('SET NULL');
    table.string('code').unique();
    table.string('title');
    table.string('unit');
    table.timestamps(false, true);
  });

  await knex.schema.createTable('size', table => {
    table.increments('id');
    table
      .integer('size_chart_id')
      .unsigned()
      .references('id')
      .inTable('size_chart')
      .onDelete('CASCADE');
    table.string('label');
    table.float('value');
    table.string('description');
    table.integer('sort_order').defaultTo(0);
    table.unique(['size_chart_id', 'label']);
    table.timestamps(false, true);
  });

  await knex.schema.createTable('listing_size', table => {
    table.increments('id');
    table
      .integer('listing_id')
      .unsigned()
      .references('id')
      .inTable('listing')
      .onDelete('CASCADE');
    table
      .integer('size_id')
      .unsigned()
      .references('id')
      .inTable('size')
      .onDelete('CASCADE');
    table.float('extra_cost').defaultTo(0);
    table.integer('inventory_count').defaultTo(0);
    table.boolean('is_default').defaultTo(false);
    table.boolean('is_active').defaultTo(true);
    table.unique(['listing_id', 'size_id']);
    table.timestamps(false, true);
  });

  await knex.schema.alterTable('listing', table => {
    table
      .integer('size_chart_id')
      .unsigned()
      .references('id')
      .inTable('size_chart')
      .onDelete('SET NULL');
  });
};

exports.down = async function(knex) {
  await knex.schema.alterTable('listing', table => {
    table.dropColumn('size_chart_id');
  });
  await knex.schema.dropTable('listing_size');
  await knex.schema.dropTable('size');
  await knex.schema.dropTable('size_chart');
};
