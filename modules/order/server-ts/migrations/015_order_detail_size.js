// A line item records the size it was ordered in twice: as a reference to the
// listing_size row, and as a copy of the label, unit and chart title. The copy
// keeps the order readable after the listing's sizes are edited or removed.
// The free-text ring_size column is replaced by these.
exports.up = async function(knex) {
  await knex.schema.alterTable('order_detail', table => {
    table
      .integer('listing_size_id')
      .unsigned()
      .references('id')
      .inTable('listing_size')
      .onDelete('SET NULL');
    table.string('size_label');
    table.string('size_unit');
    table.string('size_chart_title');
    table.float('size_extra_cost');
  });

  await knex.schema.alterTable('order_detail', table => {
    table.dropColumn('ring_size');
  });
};

exports.down = async function(knex) {
  await knex.schema.alterTable('order_detail', table => {
    table.string('ring_size');
  });

  await knex.schema.alterTable('order_detail', table => {
    table.dropColumn('listing_size_id');
    table.dropColumn('size_label');
    table.dropColumn('size_unit');
    table.dropColumn('size_chart_title');
    table.dropColumn('size_extra_cost');
  });
};
