import { returnId, truncateTables } from '@gqlapp/database-server-ts';

export async function seed(knex) {
  await truncateTables(knex, Promise, ['category', 'sub_category', 'sub_sub_category']);

  await Promise.all(
    [...Array(4).keys()].map(async i => {
      let category = await returnId(knex('category')).insert({
        title: `Category ${i + 1}`,
        description: `Category description ${i + 1}`,
        cover: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg',
        avatar: 'https://picsum.photos/200'
      });
      await Promise.all(
        [...Array(10).keys()].map(async ii => {
          let subCategory = await  returnId(knex('sub_category')).insert({
            category_id: category[0],
            title: `Sub Category ${ii + 1}`,
            description: `Sub Category description ${ii + 1}`,
            cover: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg',
            avatar: 'https://picsum.photos/200'
          });
          await Promise.all(
            [...Array(5).keys()].map(async iii => {
              return returnId(knex('sub_sub_category')).insert({
                sub_category_id: subCategory[0],
                title: `Sub Sub Category ${iii + 1}`,
                description: `Sub Sub Category description ${iii + 1}`,
                cover: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg',
                avatar: 'https://picsum.photos/200'
              });
            })
          );
        })
      );
    })
  );
}