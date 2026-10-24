import { returnId, truncateTables } from '@gqlapp/database-server-ts';

import { PRODUCTS } from '../seed-data/catalog';
import { SIZE_CHARTS, listingSizesFor } from '../seed-data/sizes';

// Runs after the listing and category seeds, since charts belong to categories
// and listing sizes belong to listings.
exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['size_chart', 'size', 'listing_size']);

  const categories = await knex('category').select('id', 'title');
  const categoryIdByTitle = new Map(categories.map(row => [row.title, row.id]));

  const chartIdByCode = new Map();
  const sizeIdByKey = new Map();

  for (const chart of SIZE_CHARTS) {
    const chartRow = await returnId(knex('size_chart')).insert({
      category_id: categoryIdByTitle.get(chart.category) || null,
      code: chart.code,
      title: chart.title,
      unit: chart.unit
    });
    chartIdByCode.set(chart.code, chartRow[0]);

    for (let position = 0; position < chart.sizes.length; position++) {
      const size = chart.sizes[position];
      const sizeRow = await returnId(knex('size')).insert({
        size_chart_id: chartRow[0],
        label: size.label,
        value: size.value,
        description: size.description,
        sort_order: position
      });
      sizeIdByKey.set(`${chart.code}:${size.label}`, sizeRow[0]);
    }
  }

  const listings = await knex('listing').select('id', 'sku');
  const listingIdBySku = new Map(listings.map(row => [row.sku, row.id]));

  for (let index = 0; index < PRODUCTS.length; index++) {
    const product = PRODUCTS[index];
    const listingId = listingIdBySku.get(product.sku);
    const sizes = listingSizesFor(product, index);
    if (!listingId || !sizes.length) continue;

    const chartCode = sizes[0].chartCode;
    await knex('listing')
      .where('id', listingId)
      .update({ size_chart_id: chartIdByCode.get(chartCode), is_ring_size: chartCode === 'RING_IN' });

    for (const size of sizes) {
      await returnId(knex('listing_size')).insert({
        listing_id: listingId,
        size_id: sizeIdByKey.get(`${chartCode}:${size.label}`),
        extra_cost: size.extraCost,
        inventory_count: size.inventoryCount,
        is_default: size.isDefault,
        is_active: true
      });
    }
  }
};
