import { returnId, truncateTables } from '@gqlapp/database-server-ts';

import { PRODUCTS } from '../seed-data/catalog';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['listing', 'listing_image', 'listing_cost', 'listing_info', 'listing_bookmark']);

  // Inserted in order so that the ids stay stable across reseeds, which keeps
  // the demo links and the order seed pointing at the same products.
  for (let index = 0; index < PRODUCTS.length; index++) {
    const product = PRODUCTS[index];

    const listing = await returnId(knex('listing')).insert({
      user_id: (index % 2) + 1,
      title: product.title,
      sku: product.sku,
      inventory_count: product.inventoryCount,
      description: product.description,
      ...product.flags
    });
    const listingId = listing[0];

    for (const imageUrl of product.images) {
      await returnId(knex('listing_image')).insert({ listing_id: listingId, image_url: imageUrl });
    }

    await returnId(knex('listing_info')).insert({ listing_id: listingId, ...product.info });

    await returnId(knex('listing_cost')).insert({
      listing_id: listingId,
      cost: product.cost,
      daily_discount: product.dailyDiscount
    });

    // Bookmark every fourth piece, alternating between the two seeded users.
    if (index % 4 === 0) {
      await returnId(knex('listing_bookmark')).insert({
        listing_id: listingId,
        user_id: ((index / 4) % 2) + 1
      });
    }
  }
};
