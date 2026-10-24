import { STALE } from '../constants/order_states';

exports.up = function(knex, Promise) {
  return Promise.all([
    knex.schema.createTable('order', table => {
      table.increments('id');
      table
        .integer('consumer_id')
        .unsigned()
        .references('id')
        .inTable('user')
        .onDelete('CASCADE');
      table
        .integer('vendor_id')
        .unsigned()
        .references('id')
        .inTable('user')
        .onDelete('CASCADE');
      table
        .integer('address_id')
        .unsigned()
        .references('id')
        .inTable('user_address')
        .onDelete('CASCADE');
      table.string('state').defaultTo(STALE);
      table.timestamps(false, true);
    }),

    // Order Details
    knex.schema.createTable('order_detail', table => {
      table.increments('id');

      table.integer('cost');
      table.string('add_ring_or_pendant');
      table.string('pooja');
      table.string('ring_size');
      table.string('lab_certificate');
      table.bool('is_order_options');
      table.integer('quantity');
      table.string('refered_by');
      table.string('gst');
      table.string('firm');

      table.string('title');
      table.string('thumbnail');
      table.string('date');

      table
        .integer('listing_id')
        .unsigned()
        .references('id')
        .inTable('listing')
        .onDelete('CASCADE');
      table
        .integer('order_id')
        .unsigned()
        .references('id')
        .inTable('order')
        .onDelete('CASCADE');
      table.timestamps(false, true);
    }),

    // payment table
    knex.schema.createTable('order_payment', table => {
      table.increments('id');
      table
        .integer('order_id')
        .unsigned()
        .references('id')
        .inTable('order')
        .onDelete('CASCADE');
      table.string('razorpay_order_id');
      table.integer('razorpay_transaction_amount');
      table.string('razorpay_signature');
      table.string('razorpay_payment_id');
      table.string('status');
      table.string('currency');

      table.timestamps(false, true);
    })

    // Order Delivery Table
  ]);
};

exports.down = function(knex, Promise) {
  return Promise.all([knex.schema.dropTable('order_detail'), knex.schema.dropTable('order')]);
};
