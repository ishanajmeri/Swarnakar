import { has } from "lodash";
import { Model, raw } from "objection";
import { camelizeKeys, decamelizeKeys, decamelize } from "humps";
import {User} from '@gqlapp/user-server-ts/sql';
import { knex, returnId } from "@gqlapp/database-server-ts";
import { CategoryListing } from "@gqlapp/category-server-ts/sql";

Model.knex(knex);

export interface Listing {
  userId: number;
  title: string;
  description: string;
  isActive: boolean;
  sku: string;
  inventoryCount: number;
  isFeatured: boolean;
  isNew: boolean;
  listingImages: ListingImage[];
  listingCost: ListingCost;
  listingInfo: ListingInfo;
}

interface ListingInfo {
  weightInCaret: number;
  weightInRatti: number;
  weightInGram: number;
  color: string;
  benefits: string;
  quality: string;
  shape: string;
  mantra: string;
  size: string;
}
interface ListingImage {
  listingId: number;
  imageUrl: string;
  description: string;
}

interface ListingCost {
  listingId: number;
  cost: number;
}

export interface Identifier {
  id: number;
}

const eager =
  "[user, listing_images, listing_cost, listing_info, category_item.[category]]";

export default class ListingDAO extends Model {
  private id: any;

  static get tableName() {
    return "listing";
  }

  static get idColumn() {
    return "id";
  }

  static get relationMappings() {
    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'listing.user_id',
          to: 'user.id'
        }
      },
      listing_images: {
        relation: Model.HasManyRelation,
        modelClass: ListingImage,
        join: {
          from: "listing.id",
          to: "listing_image.listing_id",
        },
      },
      listing_cost: {
        relation: Model.HasOneRelation,
        modelClass: ListingCost,
        join: {
          from: "listing.id",
          to: "listing_cost.listing_id",
        },
      },
      listing_bookmark: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingBookmark,
        join: {
          from: "listing.id",
          to: "listing_bookmark.listing_id",
        },
      },
      listing_info: {
        relation: Model.HasOneRelation,
        modelClass: ListingInfo,
        join: {
          from: "listing.id",
          to: "listing_info.listing_id",
        },
      },
      category_item: {
        relation: Model.HasOneRelation,
        modelClass: CategoryListing,
        join: {
          from: "listing.id",
          to: "category_listing.listing_id",
        },
      },
    };
  }

  public async listingsPagination(
    limit: number,
    after: number,
    orderBy: any,
    filter: any
  ) {
    const queryBuilder = ListingDAO.query().eager(eager);
    console.log("filter, sql", filter);
    if (orderBy && orderBy.column) {
      const column = orderBy.column;
      let order = "asc";
      if (orderBy.order) {
        order = orderBy.order;
      }

      queryBuilder.orderBy(column, order);
    } else {
      queryBuilder.orderBy("id", "desc");
    }

    if (filter) {
      if (has(filter, "isActive") && filter.isActive !== false) {
        queryBuilder.where(function() {
          this.where("is_active", filter.isActive);
        });
      }
      if (has(filter, "isFeatured") && filter.isFeatured !== false) {
        queryBuilder.where(function() {
          this.where("is_featured", filter.isFeatured);
        });
      }
      if (has(filter, "isDailyDeal") && filter.isDailyDeal !== false) {
        queryBuilder.where(function() {
          this.where("is_daily_deal", filter.isDailyDeal);
        });
      }
      if (has(filter, "isNew") && filter.isNew !== false) {
        queryBuilder.where(function() {
          this.where("is_new", filter.isNew);
        });
      }
      if (has(filter, "category") && filter.category !== "") {
        queryBuilder.where(function() {
          this.where("category.title", filter.category);
        });
      }
      if (has(filter, "lowerCost") && filter.lowerCost !== 0) {
        queryBuilder.where(function() {
          this.where("listing_cost.cost", ">", filter.lowerCost);
        });
      }

      if (has(filter, "upperCost") && filter.upperCost !== 0) {
        queryBuilder.where(function() {
          this.where("listing_cost.cost", "<", filter.upperCost);
        });
      }
      if (has(filter, "weightCategory") && filter.weightCategory !== "") {
        if (has(filter, "lowerWeight") && filter.lowerWeight !== 0) {
          queryBuilder.where(function() {
            this.where(
              `listing_info.${filter.weightCategory}`,
              ">",
              filter.lowerWeight
            );
          });
        }

        if (has(filter, "upperWeight") && filter.upperWeight !== 0) {
          queryBuilder.where(function() {
            this.where(
              `listing_info.${filter.weightCategory}`,
              "<",
              filter.upperWeight
            );
          });
        }
      }

      if (has(filter, "searchText") && filter.searchText !== "") {
        queryBuilder.where(function() {
          this.where(
            raw("LOWER(??) LIKE LOWER(?)", [
              "listing.description",
              `%${filter.searchText}%`,
            ])
          )
            .orWhere(
              raw("LOWER(??) LIKE LOWER(?)", [
                "listing.title",
                `%${filter.searchText}%`,
              ])
            )
            .orWhere(
              raw("LOWER(??) LIKE LOWER(?)", [
                "listing_cost.cost",
                `%${filter.searchText}%`,
              ])
            );
        });
      }
    }
    const rangeQueryBuilder = ListingDAO.query();

    const maxCost = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_cost AS list_cost",
          "list_cost.listing_id",
          "listing.id"
        )
        .max("list_cost.cost as var")
        .first()
    );

    const minCost = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_cost AS list_cost1",
          "list_cost1.listing_id",
          "listing.id"
        )
        .min("list_cost1.cost as var")
        .first()
    );

    const maxWeightCaret = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info",
          "list_info.listing_id",
          "listing.id"
        )
        .max("list_info.weight_in_caret as var")
        .first()
    );
    const minWeightCaret = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info1",
          "list_info1.listing_id",
          "listing.id"
        )
        .min("list_info1.weight_in_caret as var")
        .first()
    );
    const maxWeightRatti = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info2",
          "list_info2.listing_id",
          "listing.id"
        )
        .max("list_info2.weight_in_ratti as var")
        .first()
    );
    const minWeightRatti = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info3",
          "list_info3.listing_id",
          "listing.id"
        )
        .min("list_info3.weight_in_ratti as var")
        .first()
    );
    const maxWeightGram = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info4",
          "list_info4.listing_id",
          "listing.id"
        )
        .max("list_info4.weight_in_gram as var")
        .first()
    );
    const minWeightGram = camelizeKeys(
      await rangeQueryBuilder
        .from("listing")
        .leftJoin(
          "listing_info AS list_info5",
          "list_info5.listing_id",
          "listing.id"
        )
        .min("list_info5.weight_in_gram as var")
        .first()
    );

    queryBuilder
      .from("listing")
      .leftJoin("listing_cost", "listing_cost.listing_id", "listing.id")
      .leftJoin("listing_info", "listing_info.listing_id", "listing.id")
      .leftJoin("category_listing", "category_listing.listing_id", "listing.id")
      .leftJoin("category", "category.id", "category_listing.category_id")
      .groupBy("listing.id");

    console.log("maxmaxcostcost", maxCost);
    const allListings = camelizeKeys(await queryBuilder);
    const total = allListings.length;
    const res = camelizeKeys(await queryBuilder.limit(limit).offset(after));
    console.log(res);
    return {
      listings: res,
      total,
      rangeValues: {
        maxCost: maxCost.var,
        minCost: minCost.var,
        maxWeightCaret: maxWeightCaret.var,
        minWeightCaret: minWeightCaret.var,
        maxWeightRatti: maxWeightRatti.var,
        minWeightRatti: minWeightRatti.var,
        maxWeightGram: maxWeightGram.var,
        minWeightGram: minWeightGram.var,
      },
    };
  }

  public async listing(id: number) {
    const res = camelizeKeys(
      await ListingDAO.query()
        .findById(id)
        .eager(eager)
        .orderBy("id", "desc")
    );
    // console.log(query[0]);
    return res;
  }

  public async addListing(params: Listing) {
    console.log("paramparamparam", params);
    const res = await ListingDAO.query().insertGraph(decamelizeKeys(params));
    console.log("resresres", res);
    return res.id;
  }

  public async editListing(params: Listing & Identifier) {
    const res = await ListingDAO.query().upsertGraph(decamelizeKeys(params));
    return res.id;
  }

  public deleteListing(id: number) {
    return knex("listing")
      .where("id", "=", id)
      .del();
  }

  public async toggleListingIsActive(id: number, isActive: any) {
    return returnId(
      knex("listing")
        .where({ id })
        .update({ is_active: isActive })
    );
  }

  public async userListings(userId: number) {
    const res = camelizeKeys(
      await ListingDAO.query()
        .where("user_id", userId)
        .eager(eager)
        .orderBy("id", "desc")
    );
    // console.log(query[0]);
    return res;
  }

  public async myListingBookmark(userId: number, limit: number, after: number) {
    const res = camelizeKeys(
      await ListingBookmark.query()
        .where("user_id", userId)
        .eager("[listing.[listing_images, listing_cost]]")
        .orderBy("id", "desc")
        .limit(limit)
        .offset(after)
    );
    const allListings = res.map((item) => {
      return item.listing;
    });
    const total = allListings.length;
    // console.log(res);
    return { listings: allListings, total };
  }

  public async listingBookmarkStatus(listingId: number, userId: number) {
    const count = camelizeKeys(
      await ListingBookmark.query()
        .where("user_id", userId)
        .where("listing_id", listingId)
    ).length;
    let wStatus = false;
    // console.log('count', count);
    if (count > 0) {
      wStatus = true;
    }
    return wStatus;
  }

  public async addOrRemoveListingBookmark(listingId: number, userId: number) {
    const status = await this.listingBookmarkStatus(listingId, userId);
    console.log("status1", status);
    if (status) {
      await ListingBookmark.query()
        .where("listing_id", "=", listingId)
        .andWhere("user_id", "=", userId)
        .del();
      return false;
    } else {
      await ListingBookmark.query().insertGraph(
        decamelizeKeys({ listingId, userId })
      );
      return true;
    }
  }
}

// ListingImage model.
class ListingImage extends Model {
  static get tableName() {
    return "listing_image";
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
          from: "listing_image.listing_id",
          to: "listing.id",
        },
      },
    };
  }
}

// ListingCost model.
class ListingCost extends Model {
  static get tableName() {
    return "listing_cost";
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
          from: "listing_cost.listing_id",
          to: "listing.id",
        },
      },
    };
  }
}

// ListingBookmark model.
class ListingBookmark extends Model {
  static get tableName() {
    return "listing_bookmark";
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
          from: "listing_bookmark.listing_id",
          to: "listing.id",
        },
      },
    };
  }
}

// ListingInfo model.
class ListingInfo extends Model {
  static get tableName() {
    return "listing_info";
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
          from: "listing_info.listing_id",
          to: "listing.id",
        },
      },
    };
  }
}
