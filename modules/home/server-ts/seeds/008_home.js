import bcrypt from 'bcryptjs';
import { returnId, truncateTables } from '@gqlapp/database-server-ts';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['home_banner']);

  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1599256076/edgenus/eylp7iurhdn2wojbrb9a.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1599256103/edgenus/jvof07nqbvrynpz1tcvk.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1599256128/edgenus/zl3djqxi2dbkpemvqmby.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1599256147/edgenus/qo1dmgvnybkplrbdgeg4.jpg',
    label: 'carousel',
    link: null
  });
  // await returnId(knex('home_banner')).insert({
  //   title: 'Gem1',
  //   image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems.jpg',
  //   label: 'carousel',
  //   link: null,
  // });
  // await returnId(knex('home_banner')).insert({
  //   title: 'Gem2',
  //   image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems_jewellery-compressor.jpg',
  //   label: 'carousel',
  //   link: '/',
  // });
  // await returnId(knex('home_banner')).insert({
  //   title: 'Gem3',
  //   image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/Gemstone_recommendation-_PMKK_GEMS.jpg',
  //   label: 'carousel',
  //   link: null,
  // });
  // await returnId(knex('home_banner')).insert({
  //   title: 'Gem4',
  //   image_url: 'https://rashiratanjaipur.net/media/wysiwyg/savan_banner.jpg',
  //   label: 'carousel',
  //   link: null,
  // });
  // await returnId(knex('home_banner')).insert({
  //   title: 'Gem5',
  //   image_url: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/banner_-_pmkkgems.jpg',
  //   label: 'carousel',
  //   link: '',
  // });
  await returnId(knex('home_banner')).insert({
    title: 'Blue Sapphire',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006096/edgenus/vcpe5khqwga5olnqvood.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Coral',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006129/edgenus/afficirquirb9couqzyx.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Emerald',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006141/edgenus/j9rqjqlxiym0jbryloyt.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gomed',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006157/edgenus/bh9atg1hnyrw0uvk4lhb.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Ruby',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006172/edgenus/mjwb3ohvhgwvvunphu2a.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Yellow Sapphire',
    image_url: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600006184/edgenus/akspilhjqmc366dhl8qg.png',
    label: 'gem',
    link: ''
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
