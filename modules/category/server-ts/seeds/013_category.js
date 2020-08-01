import { returnId, truncateTables } from "@gqlapp/database-server-ts";

export async function seed(knex) {
  await truncateTables(knex, Promise, ["category", "category_listing"]);

  await Promise.all(
    [...Array(4).keys()].map(async (i) => {
      let category = await returnId(knex("category")).insert({
        title: `Category ${i + 1}`,
        description: `Category description ${i + 1}`,
        cover:
          "https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg",
        avatar: "https://picsum.photos/200",
        level: i % 2 === 0 ? 3 : 2,
      });
      await Promise.all(
        [...Array(10).keys()].map(async (ii) => {
          let subCategory = await returnId(knex("category")).insert({
            category_id: category[0],
            title: `Sub Category ${i + 1} ${ii}`,
            description: `Sub Category description ${i + 1} ${ii}`,
            cover:
              "https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg",
            avatar: "https://picsum.photos/200",
          });
          i % 2 === 0 &&
            (await Promise.all(
              [...Array(5).keys()].map(async (iii) => {
                return returnId(knex("category")).insert({
                  category_id: subCategory[0],
                  title: `Sub Sub Category ${i + 1} ${ii} ${iii}`,
                  description: `Sub Sub Category description ${i + 1} ${ii}`,
                  cover:
                    "https://res.cloudinary.com/dpvrqxttb/image/upload/v1587816894/vjpsys4h8owcwgndhqxk.jpg",
                  avatar: "https://picsum.photos/200",
                });
              })
            ));
        })
      );
    })
  );
  await Promise.all(
    [...Array(150).keys()].map(async (iii) => {
      return returnId(knex("category_listing")).insert({
        category_id: Math.round(Math.random() * (140 - 6) + 6),
        listing_id: iii + 1,
      });
    })
  );
}
