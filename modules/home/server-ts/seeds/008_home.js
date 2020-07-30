import bcrypt from 'bcryptjs';
import { returnId, truncateTables } from '@gqlapp/database-server-ts';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['home_banner']);

  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems.jpg',
    link: null,
    label: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems_jewellery-compressor.jpg',
    link: '/',
    label: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/Gemstone_recommendation-_PMKK_GEMS.jpg',
    link: null,
    label: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/savan_banner.jpg',
    link: null,
    label: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/banner_-_pmkkgems.jpg',
    link: '',
    label: '',
  });
  //   await Promise.all(
  //     [...Array(3).keys()].map(async () => {
  //       return returnId(knex('home_banner')).insert({
  //         image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems.jpg',
  //         link: '',
  //         label: '',
  //       });
  //     })
  //   );
};
