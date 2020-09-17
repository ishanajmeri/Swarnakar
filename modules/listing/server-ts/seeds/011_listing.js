import { returnId, truncateTables } from '@gqlapp/database-server-ts';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['listing', 'listing_image', 'listing_cost', 'listing_info']);

  await Promise.all(
    [...Array(100).keys()].map(async ii => {
      const listing = await returnId(knex('listing')).insert({
        user_id: Math.floor(Math.random() * 2) + 1,
        // user_id: 1,
        title: `Listing ${ii + 1}`,
        sku: `${Math.floor(Math.random() * 2) + 1}`,
        inventory_count: Math.floor(Math.random() * 2) + 1,
        is_quantity_fixed: Math.random() < 0.6 ? false : true,
        is_featured: Boolean(Math.round(Math.random())),
        is_new: Boolean(Math.round(Math.random())),
        description: `This is listing ${ii + 1}`,
        is_active: Math.random() < 0.6 ? true : false,
        is_daily_deal: ii % 2 == 0 ? true : false,
        is_order_options: Math.random() < 0.6 ? false : true,

        is_discount: Math.random() < 0.6 ? false : true,
        is_ring: Math.random() < 0.6 ? false : true,
        is_pooja: Math.random() < 0.6 ? false : true,
        is_lab_certificate: Math.random() < 0.6 ? false : true,
        is_ring_size: Math.random() < 0.6 ? false : true
      });
      await Promise.all(
        [...Array(3).keys()].map(async () => {
          return returnId(knex('listing_image')).insert({
            listing_id: listing[0],
            image_url: `https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcQXZ8SesX28HePAR71L995TcEpkx91g6SudGMG9FSC97oCkKkSI&usqp=CAU`
          });
        })
      );
      await returnId(knex('listing_info')).insert({
        listing_id: listing[0],
        weight_in_caret: Math.random() * (999 - 100 + 1) + 100,
        weight_in_ratti: Math.random() * (999 - 100 + 1) + 100,
        weight_in_gram: Math.random() * (999 - 100 + 1) + 100,
        color: 'Red',
        benefits: 'heart health',
        quality: 'New',
        shape: 'Circle',
        mantra: 'Gayatri',
        size: '30cm'
      });

      await returnId(knex('listing_cost')).insert({
        listing_id: listing[0],
        cost: Math.random() * (999 - 100 + 1) + 100,
        daily_discount: ii % 2 == 0 ? Math.random() * (60 - 2) + 2 : null
      });
      (Math.random() < 0.6 ? false : true) &&
        (await returnId(knex('listing_bookmark')).insert({
          listing_id: listing[0],
          user_id: Math.floor(Math.random() * 2) + 1
        }));
    })
  );
};
