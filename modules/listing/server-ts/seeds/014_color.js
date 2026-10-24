import { returnId, truncateTables } from '@gqlapp/database-server-ts';

import { PRODUCTS } from '../seed-data/catalog';
import { COLORS, listingColorsFor } from '../seed-data/colors';

// Runs after the listing seed, since listing colours belong to listings.
exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['color', 'listing_color']);

  const colorIdByCode = new Map();
  for (let position = 0; position < COLORS.length; position++) {
    const color = COLORS[position];
    const row = await returnId(knex('color')).insert({
      code: color.code,
      name: color.name,
      hex: color.hex,
      sort_order: position
    });
    colorIdByCode.set(color.code, row[0]);
  }

  const listings = await knex('listing').select('id', 'sku');
  const listingIdBySku = new Map(listings.map(row => [row.sku, row.id]));

  for (const product of PRODUCTS) {
    const listingId = listingIdBySku.get(product.sku);
    if (!listingId) continue;

    for (const color of listingColorsFor(product)) {
      await returnId(knex('listing_color')).insert({
        listing_id: listingId,
        color_id: colorIdByCode.get(color.code),
        is_default: color.isDefault,
        is_active: true
      });
    }
  }
};
