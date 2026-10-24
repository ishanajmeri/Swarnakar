import { returnId, truncateTables } from '@gqlapp/database-server-ts';

// Hero slides for the home page carousel. The categories are seeded later
// (013_category), so the links point at the catalogue rather than at a
// category id that does not exist yet.
const CAROUSEL = [
  {
    title: 'The Éclat Collection',
    image_url: 'https://loremflickr.com/2048/864/gold,bracelet,luxury?lock=701'
  },
  {
    title: 'High Jewellery',
    image_url: 'https://loremflickr.com/2048/864/diamond,necklace,jewellery?lock=702'
  },
  {
    title: 'Bridal',
    image_url: 'https://loremflickr.com/2048/864/engagement,ring,diamond?lock=703'
  },
  {
    title: 'The Lynx Collection',
    image_url: 'https://loremflickr.com/2048/864/panther,gold,jewellery?lock=704'
  }
];

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['home_banner']);

  for (const banner of CAROUSEL) {
    await returnId(knex('home_banner')).insert({
      title: banner.title,
      image_url: banner.image_url,
      label: 'carousel',
      link: '/listings'
    });
  }
};
