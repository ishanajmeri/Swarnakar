import { returnId, truncateTables } from '@gqlapp/database-server-ts';

exports.seed = async function(knex) {
  await truncateTables(knex, Promise, ['home_banner']);

  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359717/gems-Crousal-1_ict2yn.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359745/received_348140716212565_vrhlfu.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359760/shiv_rudraksha_final_oe19er.jpg',
    label: 'carousel',
    link: null
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gem1',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359776/write_your_future_final_ls5gfi.jpg',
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
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359589/Blue_Sapphire_pls984.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Coral',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359618/coral_rqfazv.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Emerald',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359629/emerald_uddwow.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Gomed',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359639/gomed_jvhj3i.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Ruby',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359650/ruby_z20gfq.png',
    label: 'gem',
    link: ''
  });
  await returnId(knex('home_banner')).insert({
    title: 'Yellow Sapphire',
    image_url: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359661/yellow_Sapphire_i4wajs.png',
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
