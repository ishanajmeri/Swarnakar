import { returnId, truncateTables } from '@gqlapp/database-server-ts';
import { PRODUCTS } from '@gqlapp/listing-server-ts/seed-data/catalog';

import STATES from '../constants/order_states';

// Runs after the listing and size seeds, so line items can point at real
// listings and at the sizes those listings are offered in.
export async function seed(knex, Promise) {
  await truncateTables(knex, Promise, ['order', 'order_detail', 'order_payment']);

  const listings = await knex('listing').select('id', 'sku');
  const idBySku = new Map(listings.map(row => [row.sku, row.id]));

  const sizeFor = (listingId, label) =>
    knex('listing_size')
      .join('size', 'size.id', 'listing_size.size_id')
      .join('size_chart', 'size_chart.id', 'size.size_chart_id')
      .where('listing_size.listing_id', listingId)
      .where('size.label', label)
      .first(
        'listing_size.id',
        'listing_size.extra_cost',
        'size.label',
        'size_chart.title AS chart_title',
        'size_chart.unit'
      );

  // Each line is ordered in the listing's default colour.
  const defaultColorFor = listingId =>
    knex('listing_color')
      .join('color', 'color.id', 'listing_color.color_id')
      .where('listing_color.listing_id', listingId)
      .where('listing_color.is_default', true)
      .first('listing_color.id', 'color.name');

  // `sizeLabel` is required for sized listings and omitted for one-size ones.
  const lineItem = async (orderId, sku, quantity, sizeLabel) => {
    const product = PRODUCTS.find(item => item.sku === sku);
    const listingId = idBySku.get(sku);
    const size = sizeLabel ? await sizeFor(listingId, sizeLabel) : null;
    if (sizeLabel && !size) {
      throw new Error(`Order seed: ${sku} is not offered in size ${sizeLabel}`);
    }
    const color = await defaultColorFor(listingId);
    const extraCost = size ? size.extra_cost : 0;

    return returnId(knex('order_detail')).insert({
      order_id: orderId,
      listing_id: listingId,
      title: product.title,
      thumbnail: product.images[0],
      cost: Math.round(product.cost + extraCost),
      quantity,
      is_order_options: product.flags.is_order_options,
      listing_size_id: size ? size.id : null,
      size_label: size ? size.label : null,
      size_unit: size ? size.unit : null,
      size_chart_title: size ? size.chart_title : null,
      size_extra_cost: size ? extraCost : null,
      listing_color_id: color ? color.id : null,
      color_name: color ? color.name : null,
      add_ring_or_pendant: null,
      pooja: null,
      lab_certificate: product.flags.is_lab_certificate ? 'IGI certificate included' : null,
      date: '14 March'
    });
  };

  // A cart left in progress: a ring, a necklace in a longer length and a pair
  // of earrings, which come in one size.
  const orderStale = await returnId(knex('order')).insert({
    consumer_id: 1,
    vendor_id: 1,
    state: STATES.STALE
  });
  await lineItem(orderStale[0], '96069R-18WR-DD', 1, '14');
  await lineItem(orderStale[0], '96940N-18KR-DD', 1, '20"');
  await lineItem(orderStale[0], '96940E-18KW-DD', 2);

  // A placed order awaiting fulfilment: a bracelet, a necklace and a ring.
  const orderInitiated = await returnId(knex('order')).insert({
    consumer_id: 1,
    vendor_id: 1,
    address_id: 1,
    state: STATES.INITIATED
  });
  await lineItem(orderInitiated[0], '96938B-18KW-DD', 1, '2.6');
  await lineItem(orderInitiated[0], '96651N-24GG-00', 1, '18"');
  await lineItem(orderInitiated[0], '95326R-18WR-DD', 1, '16');
}
