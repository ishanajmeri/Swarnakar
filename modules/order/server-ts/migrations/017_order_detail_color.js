// A line item records the colour it was ordered in, as a reference and as a
// copy of the name, the same way it records its size.
exports.up = async function(knex) {
  await knex.schema.alterTable('order_detail', table => {
    table
      .integer('listing_color_id')
      .unsigned()
      .references('id')
      .inTable('listing_color')
      .onDelete('SET NULL');
    table.string('color_name');
  });
};

exports.down = async function(knex) {
  await knex.schema.alterTable('order_detail', table => {
    table.dropColumn('listing_color_id');
    table.dropColumn('color_name');
  });
};
