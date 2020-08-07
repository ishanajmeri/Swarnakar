import bcrypt from 'bcryptjs';
import { returnId, truncateTables } from '@gqlapp/database-server-ts';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['home_banner']);

  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems.jpg',
    label: 'carousel',
    link: null,
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems_jewellery-compressor.jpg',
    label: 'carousel',
    link: '/',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/Gemstone_recommendation-_PMKK_GEMS.jpg',
    label: 'carousel',
    link: null,
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/savan_banner.jpg',
    label: 'carousel',
    link: null,
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/banner_-_pmkkgems.jpg',
    label: 'carousel',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Blue_Sapphire.JPG',
    label: 'gem',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Ruby.JPG',
    label: 'gem',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/opal.JPG',
    label: 'gem',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Yellow_Sapphire.JPG',
    label: 'gem',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/home_page/Blank.jpg',
    label: 'gem',
    link: '',
  });
  await returnId(knex('home_banner')).insert({
    image_url: 'https://rashiratanjaipur.net/media/wysiwyg/emerald.jpg',
    label: 'gem',
    link: '',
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
