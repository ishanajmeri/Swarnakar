import { has } from 'lodash';
import { Model, raw } from 'objection';
import { camelizeKeys, decamelizeKeys, decamelize } from 'humps';
import { User } from '@gqlapp/user-server-ts/sql';
import { knex, returnId } from '@gqlapp/database-server-ts';
import { CategoryListing } from '@gqlapp/category-server-ts/sql';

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
  sizeChartId: number;
  listingSizes: ListingSizeItem[];
  listingColors: ListingColorItem[];
}

interface ListingColorItem {
  id: number;
  listingId: number;
  colorId: number;
  isDefault: boolean;
  isActive: boolean;
}

interface ListingSizeItem {
  id: number;
  listingId: number;
  sizeId: number;
  extraCost: number;
  inventoryCount: number;
  isDefault: boolean;
  isActive: boolean;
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
  '[user, listing_images, listing_cost, listing_info, category_item.[category], size_chart, listing_sizes(bySortOrder).[size], listing_colors(bySortOrder).[color]]';

export default class ListingDAO extends Model {
  private id: any;

  static get tableName() {
    return 'listing';
  }

  static get idColumn() {
    return 'id';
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
          from: 'listing.id',
          to: 'listing_image.listing_id'
        }
      },
      listing_cost: {
        relation: Model.HasOneRelation,
        modelClass: ListingCost,
        join: {
          from: 'listing.id',
          to: 'listing_cost.listing_id'
        }
      },
      listing_bookmark: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingBookmark,
        join: {
          from: 'listing.id',
          to: 'listing_bookmark.listing_id'
        }
      },
      listing_info: {
        relation: Model.HasOneRelation,
        modelClass: ListingInfo,
        join: {
          from: 'listing.id',
          to: 'listing_info.listing_id'
        }
      },
      category_item: {
        relation: Model.HasOneRelation,
        modelClass: CategoryListing,
        join: {
          from: 'listing.id',
          to: 'category_listing.listing_id'
        }
      },
      size_chart: {
        relation: Model.BelongsToOneRelation,
        modelClass: SizeChart,
        join: {
          from: 'listing.size_chart_id',
          to: 'size_chart.id'
        }
      },
      listing_sizes: {
        relation: Model.HasManyRelation,
        modelClass: ListingSize,
        join: {
          from: 'listing.id',
          to: 'listing_size.listing_id'
        }
      },
      listing_colors: {
        relation: Model.HasManyRelation,
        modelClass: ListingColor,
        join: {
          from: 'listing.id',
          to: 'listing_color.listing_id'
        }
      }
    };
  }

  public async listingsPagination(limit: number, after: number, orderBy: any, filter: any) {
    const queryBuilder = ListingDAO.query().eager(eager);
    // console.log('filter, sql', filter);
    if (orderBy && orderBy.column) {
      const column = orderBy.column;
      let order = 'asc';
      if (orderBy.order) {
        order = orderBy.order;
      }

      queryBuilder.orderBy(column, order);
    } else {
      queryBuilder.orderBy('id', 'desc');
    }

    if (filter) {
      if (has(filter, 'isActive') && filter.isActive !== false) {
        queryBuilder.where(function() {
          this.where('is_active', filter.isActive);
        });
      }
      if (has(filter, 'isFeatured') && filter.isFeatured !== false) {
        queryBuilder.where(function() {
          this.where('is_featured', filter.isFeatured);
        });
      }
      if (has(filter, 'isDailyDeal') && filter.isDailyDeal !== false) {
        queryBuilder.where(function() {
          this.where('is_daily_deal', filter.isDailyDeal);
        });
      }
      if (has(filter, 'isNew') && filter.isNew !== false) {
        queryBuilder.where(function() {
          this.where('is_new', filter.isNew);
        });
      }
      if (has(filter, 'category') && filter.category !== '') {
        queryBuilder.where(function() {
          this.where('category.title', filter.category);
        });
      }
      if (has(filter, 'lowerCost') && filter.lowerCost !== 0) {
        queryBuilder.where(function() {
          this.where('listing_cost.cost', '>=', filter.lowerCost);
        });
      }

      if (has(filter, 'upperCost') && filter.upperCost !== 0) {
        queryBuilder.where(function() {
          this.where('listing_cost.cost', '<=', filter.upperCost);
        });
      }
      if (has(filter, 'weightCategory') && filter.weightCategory !== '') {
        if (has(filter, 'lowerWeight') && filter.lowerWeight !== 0) {
          queryBuilder.where(function() {
            this.where(`listing_info.${filter.weightCategory}`, '>', filter.lowerWeight);
          });
        }

        if (has(filter, 'upperWeight') && filter.upperWeight !== 0) {
          queryBuilder.where(function() {
            this.where(`listing_info.${filter.weightCategory}`, '<', filter.upperWeight);
          });
        }
      }

      if (has(filter, 'searchText') && filter.searchText !== '') {
        queryBuilder.where(function() {
          this.where(raw('LOWER(??) LIKE LOWER(?)', ['listing.description', `%${filter.searchText}%`]))
            .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['listing.title', `%${filter.searchText}%`]))
            .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['listing_cost.cost', `%${filter.searchText}%`]));
        });
      }
    }
    const rangeQueryBuilder = ListingDAO.query();

    // The price range of the listings in view: one category's when the filter
    // names one, so a category page's price slider spans its own pieces.
    const costRangeQuery = knex('listing')
      .leftJoin('listing_cost AS range_cost', 'range_cost.listing_id', 'listing.id')
      .min('range_cost.cost as min')
      .max('range_cost.cost as max')
      .first();
    if (filter && filter.category) {
      costRangeQuery
        .join('category_listing AS range_cl', 'range_cl.listing_id', 'listing.id')
        .join('category AS range_category', 'range_category.id', 'range_cl.category_id')
        .where('range_category.title', filter.category);
    }
    const costRange = await costRangeQuery;
    const maxCost = { var: costRange && costRange.max };
    const minCost = { var: costRange && costRange.min };

    const maxWeightCaret = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info', 'list_info.listing_id', 'listing.id')
        .max('list_info.weight_in_caret as var')
        .first()
    );
    const minWeightCaret = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info1', 'list_info1.listing_id', 'listing.id')
        .min('list_info1.weight_in_caret as var')
        .first()
    );
    const maxWeightRatti = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info2', 'list_info2.listing_id', 'listing.id')
        .max('list_info2.weight_in_ratti as var')
        .first()
    );
    const minWeightRatti = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info3', 'list_info3.listing_id', 'listing.id')
        .min('list_info3.weight_in_ratti as var')
        .first()
    );
    const maxWeightGram = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info4', 'list_info4.listing_id', 'listing.id')
        .max('list_info4.weight_in_gram as var')
        .first()
    );
    const minWeightGram = camelizeKeys(
      await rangeQueryBuilder
        .from('listing')
        .leftJoin('listing_info AS list_info5', 'list_info5.listing_id', 'listing.id')
        .min('list_info5.weight_in_gram as var')
        .first()
    );

    queryBuilder
      .from('listing')
      .leftJoin('listing_cost', 'listing_cost.listing_id', 'listing.id')
      .leftJoin('listing_info', 'listing_info.listing_id', 'listing.id')
      .leftJoin('category_listing', 'category_listing.listing_id', 'listing.id')
      .leftJoin('category', 'category.id', 'category_listing.category_id')
      .groupBy('listing.id');

    // console.log('maxmaxcostcost', maxCost);
    const allListings = camelizeKeys(await queryBuilder);
    const total = allListings.length;
    const res = camelizeKeys(await queryBuilder.limit(limit).offset(after));
    // console.log(res);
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
        minWeightGram: minWeightGram.var
      }
    };
  }

  public async listing(id: number) {
    const res = camelizeKeys(
      await ListingDAO.query()
        .findById(id)
        .eager(eager)
        .orderBy('id', 'desc')
    );
    // console.log(query[0]);
    return res;
  }

  public async sizeCharts() {
    return camelizeKeys(
      await SizeChart.query()
        .eager('sizes(bySortOrder)')
        .orderBy('id')
    );
  }

  public async colors() {
    return camelizeKeys(await Color.query().orderBy('sort_order'));
  }

  // One size of a listing, with its size and chart, for pricing a line item.
  // Returns undefined when the size does not belong to the listing.
  public async listingSize(listingId: number, listingSizeId: number) {
    return camelizeKeys(
      await ListingSize.query()
        .eager('size.[size_chart]')
        .where('listing_id', listingId)
        .findById(listingSizeId)
    );
  }

  public async addListing(params: Listing) {
    // console.log('paramparamparam', params);
    const res = await ListingDAO.query().insertGraph(decamelizeKeys(params));
    // console.log('resresres', res);
    return res.id;
  }

  public async editListing(params: Listing & Identifier) {
    const res = await ListingDAO.query().upsertGraph(decamelizeKeys(params));
    return res.id;
  }

  public deleteListing(id: number) {
    return knex('listing')
      .where('id', '=', id)
      .del();
  }

  public async toggleListingIsActive(id: number, isActive: any) {
    return returnId(
      knex('listing')
        .where({ id })
        .update({ is_active: isActive })
    );
  }

  public async userListings(userId: number) {
    const res = camelizeKeys(
      await ListingDAO.query()
        .where('user_id', userId)
        .eager(eager)
        .orderBy('id', 'desc')
    );
    // console.log(query[0]);
    return res;
  }

  public async myListingBookmark(userId: number, limit: number, after: number) {
    const res = camelizeKeys(
      await ListingBookmark.query()
        .where('user_id', userId)
        .eager('[listing.[listing_images, listing_cost]]')
        .orderBy('id', 'desc')
        .limit(limit)
        .offset(after)
    );
    const allListings = res.map(item => {
      return item.listing;
    });
    const total = allListings.length;
    // console.log(res);
    return { listings: allListings, total };
  }

  public async listingBookmarkStatus(listingId: number, userId: number) {
    const count = camelizeKeys(
      await ListingBookmark.query()
        .where('user_id', userId)
        .where('listing_id', listingId)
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
    // console.log('status1', status);
    if (status) {
      await ListingBookmark.query()
        .where('listing_id', '=', listingId)
        .andWhere('user_id', '=', userId)
        .del();
      return false;
    } else {
      await ListingBookmark.query().insertGraph(decamelizeKeys({ listingId, userId }));
      return true;
    }
  }
}

// ListingImage model.
class ListingImage extends Model {
  static get tableName() {
    return 'listing_image';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_image.listing_id',
          to: 'listing.id'
        }
      }
    };
  }
}

// ListingCost model.
class ListingCost extends Model {
  static get tableName() {
    return 'listing_cost';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_cost.listing_id',
          to: 'listing.id'
        }
      }
    };
  }
}

// ListingBookmark model.
class ListingBookmark extends Model {
  static get tableName() {
    return 'listing_bookmark';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_bookmark.listing_id',
          to: 'listing.id'
        }
      }
    };
  }
}

// ListingInfo model.
class ListingInfo extends Model {
  static get tableName() {
    return 'listing_info';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_info.listing_id',
          to: 'listing.id'
        }
      }
    };
  }
}

// SizeChart model: one sizing system, e.g. Indian ring sizes.
export class SizeChart extends Model {
  static get tableName() {
    return 'size_chart';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      sizes: {
        relation: Model.HasManyRelation,
        modelClass: Size,
        join: {
          from: 'size_chart.id',
          to: 'size.size_chart_id'
        }
      }
    };
  }
}

// Size model: one size within a chart.
export class Size extends Model {
  static get tableName() {
    return 'size';
  }

  static get idColumn() {
    return 'id';
  }

  static get modifiers() {
    return {
      bySortOrder(builder: any) {
        builder.orderBy('sort_order');
      }
    };
  }

  static get relationMappings() {
    return {
      size_chart: {
        relation: Model.BelongsToOneRelation,
        modelClass: SizeChart,
        join: {
          from: 'size.size_chart_id',
          to: 'size_chart.id'
        }
      }
    };
  }
}

// ListingSize model: a size a listing is offered in, with its surcharge and stock.
export class ListingSize extends Model {
  static get tableName() {
    return 'listing_size';
  }

  static get idColumn() {
    return 'id';
  }

  static get modifiers() {
    return {
      // Smallest size first, following the chart's order.
      bySortOrder(builder: any) {
        builder.orderByRaw('(SELECT sort_order FROM size WHERE size.id = listing_size.size_id)');
      }
    };
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_size.listing_id',
          to: 'listing.id'
        }
      },
      size: {
        relation: Model.BelongsToOneRelation,
        modelClass: Size,
        join: {
          from: 'listing_size.size_id',
          to: 'size.id'
        }
      }
    };
  }
}

// Color model: a metal colour, e.g. rose gold.
export class Color extends Model {
  static get tableName() {
    return 'color';
  }

  static get idColumn() {
    return 'id';
  }
}

// ListingColor model: a colour a listing is offered in.
export class ListingColor extends Model {
  static get tableName() {
    return 'listing_color';
  }

  static get idColumn() {
    return 'id';
  }

  static get modifiers() {
    return {
      // In the colours' own order: gold, silver, rose gold.
      bySortOrder(builder: any) {
        builder.orderByRaw('(SELECT sort_order FROM color WHERE color.id = listing_color.color_id)');
      }
    };
  }

  static get relationMappings() {
    return {
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'listing_color.listing_id',
          to: 'listing.id'
        }
      },
      color: {
        relation: Model.BelongsToOneRelation,
        modelClass: Color,
        join: {
          from: 'listing_color.color_id',
          to: 'color.id'
        }
      }
    };
  }
}
