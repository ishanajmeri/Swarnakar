import {
  camelizeKeys,
  decamelizeKeys,
  //  decamelize
} from "humps";
import {
  Model,
  // raw
} from "objection";
import {
  knex,
  // returnId
  //  orderedFor
} from "@gqlapp/database-server-ts";
// import { has } from 'lodash';
import ListingDAO from '@gqlapp/listing-server-ts/sql';

Model.knex(knex);

const eager = "[sub_categories.[sub_categories]]";

export class Category extends Model {
  // private id: any;

  static get tableName() {
    return "category";
  }

  static get idColumn() {
    return "id";
  }

  static get relationMappings() {
    return {
      sub_categories: {
        relation: Model.HasManyRelation,
        modelClass: Category,
        join: {
          from: "category.id",
          to: "category.category_id",
        },
      },
      category_listing: {
        relation: Model.HasManyRelation,
        modelClass: CategoryListing,
        join: {
          from: "category.id",
          to: "category_listing.category_id",
        },
      },
    };
  }

  public async categories() {
    return camelizeKeys(
      await Category.query()
        .eager(eager)
        .from("category")
        .leftJoin("category As Cat", "Cat.category_id", "category.id")
        .where("category.category_id", null)
        .orderBy("id", "desc")
        .groupBy("category.id")

    );
  }

  public async category(id: number) {
    const res = camelizeKeys(
      await Category.query()
        .findById(id)
        .eager(eager)
        .from("category")
        .leftJoin("category As Cat", "Cat.category_id", "category.id")
        // .where("category.category_id", null)
        .orderBy("id", "desc")
        .groupBy("category.id")
    );
    return res;
  }

  public async addCategory(input: any) {
    const res = await Category.query().insertGraph(decamelizeKeys(input));
    return res.id;
  }

  public async updateCategory(input: any) {
    const res = await Category.query().upsertGraph(decamelizeKeys(input));
    return res.id;
  }

  public async deleteCategory(id: number) {
    return knex("category")
      .where({ id })
      .del();
  }
}



export default Category;


export class CategoryListing extends Model {
  static get tableName() {
    return "category_listing";
  }

  static get idColumn() {
    return "id";
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: "category_listing.listing_id",
          to: "listing.id",
        },
      },
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Category,
        join: {
          from: "category_listing.category_id",
          to: "category.id",
        },
      },
    };
  }
}