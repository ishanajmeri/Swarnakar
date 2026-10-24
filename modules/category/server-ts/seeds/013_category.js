import { returnId, truncateTables } from '@gqlapp/database-server-ts';
import { CATEGORY_TREE, PRODUCTS } from '@gqlapp/listing-server-ts/seed-data/catalog';

const COVER = photo => `https://loremflickr.com/1200/500/${photo}?lock=900`;
const AVATAR = photo => `https://loremflickr.com/300/300/${photo}?lock=901`;

export async function seed(knex) {
  await truncateTables(knex, Promise, ['category', 'category_listing']);

  // One flat tier of categories. `level` records how many tiers deep the tree
  // goes, which is now always one.
  const idByTitle = new Map();

  for (const category of CATEGORY_TREE) {
    const row = await returnId(knex('category')).insert({
      title: category.title,
      description: category.description,
      cover: COVER(category.photo),
      avatar: AVATAR(category.photo),
      level: 1
    });
    idByTitle.set(category.title, row[0]);
  }

  // The listing seed has already run, so look the products up by sku rather
  // than assuming their ids.
  const listings = await knex('listing').select('id', 'sku');
  const idBySku = new Map(listings.map(row => [row.sku, row.id]));

  for (const product of PRODUCTS) {
    const listingId = idBySku.get(product.sku);
    const categoryId = idByTitle.get(product.category);

    if (listingId && categoryId) {
      await returnId(knex('category_listing')).insert({ category_id: categoryId, listing_id: listingId });
    }
  }
}
