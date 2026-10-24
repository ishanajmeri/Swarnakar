import { camelizeKeys, decamelizeKeys, decamelize } from 'humps';
import { Model, raw } from 'objection';
import { knex, returnId, orderedFor } from '@gqlapp/database-server-ts';
import { has } from 'lodash';
// import { User, UserAddress } from '@gqlapp/user-server-ts/sql';
import ListingDAO, { ListingSize } from '@gqlapp/listing-server-ts/sql';
import Addresses from '@gqlapp/addresses-server-ts/sql';
import { RING, POOJA, LAB_CERTIFICATE } from '@gqlapp/order-client-react/components/Constants';

// import { has } from 'lodash';
import STATES from './constants/order_states';

// Give the knex object to objection.
Model.knex(knex);

interface OrderDetail {
  orderId: number;
  date: string;
  cost: number;
  quantity: number;
  title: string;
  thumbnail: string;
  listingId: number;
  listingSizeId: number;
  listingColorId: number;
  addRingOrPendant: string;
  pooja: string;
  labCertificate: string;
}

const addOnPrice = (options: Array<{ title: string; price: number }>, title: string) => {
  const option = title && options.find(item => item.title === title);
  return option ? option.price : 0;
};

export interface Order {
  id: number;
  userId: number;
  state: string;
  isActive: boolean;
  orderDetails: OrderDetail[];
}

export interface Identifier {
  id: number;
}

const eager_od = '[order]';
// const eager =
//   '[user.[profile], user_address, order_details.[extension.[order_detail], listing.[user.[profile], listing_images,  listing_detail.damages, listing_rental, listing_content]], order_payment, cards]';

const eager =
  '[order_details.[listing.[size_chart, listing_sizes(bySortOrder).[size], listing_colors(bySortOrder).[color]]], address, order_payment]';

export default class OrderDAO extends Model {
  // private id: any;

  static get tableName() {
    return 'order';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      // user: {
      //   relation: Model.BelongsToOneRelation,
      //   modelClass: User,
      //   join: {
      //     from: 'order.user_id',
      //     to: 'user.id'
      //   }
      // },
      order_details: {
        relation: Model.HasManyRelation,
        modelClass: OrderDetail,
        join: {
          from: 'order.id',
          to: 'order_detail.order_id'
        }
      },
      address: {
        relation: Model.HasOneRelation,
        modelClass: Addresses,
        join: {
          from: 'order.address_id',
          to: 'user_address.id'
        }
      },
      order_payment: {
        relation: Model.HasOneRelation,
        modelClass: OrderPayment,
        join: {
          from: 'order.id',
          to: 'order_payment.order_id'
        }
      }
    };
  }

  public async getOrders(limit: number, after: number, orderBy: any, filter: any) {
    // To Do Change return type

    const queryBuilder = OrderDAO.query().eager(eager);
    // console.log(await queryBuilder);

    if (orderBy && orderBy.column) {
      const column = orderBy.column;
      let order = 'asc';
      if (orderBy.order) {
        order = orderBy.order;
      }

      queryBuilder.orderBy(decamelize(column), order);
    } else {
      queryBuilder.orderBy('id', 'desc');
    }

    if (filter) {
      if (has(filter, 'state') && filter.state !== '') {
        queryBuilder.where(function() {
          this.where('state', filter.state);
        });
      }
      if (has(filter, 'username') && filter.username !== '') {
        queryBuilder.where(function() {
          // console.log('object', this.where('consumer_id', ))
          this.where(raw('LOWER(??) LIKE LOWER(?)', ['user.username', `%${filter.username}%`]));
        });
      }

      // if (has(filter, 'searchText') && filter.searchText !== '') {
      //   queryBuilder
      //     .from('order')
      //     .leftJoin('order_content AS ld', 'ld.order_id', 'order.id')
      //     .where(function() {
      //       this.where(raw('LOWER(??) LIKE LOWER(?)', ['description', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.model', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.gear', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.brand', `%${filter.searchText}%`]));
      //     });
      // }
    }
    queryBuilder
      .from('order')
      .leftJoin('user', 'user.id', 'order.consumer_id')
      .groupBy('order.id');

    const allOrder = camelizeKeys(await queryBuilder);
    const total = allOrder.length;
    const res = camelizeKeys(await queryBuilder.limit(limit).offset(after));
    return { orders: res, total };
  }

  public async userDeliveries(userId) {
    const res = camelizeKeys(
      await OrderDAO.query()
        .where('vendor_id', userId)
        .whereNot('state', STATES.STALE)
        .eager(eager)
        .orderBy('id', 'desc')
    );
    // console.log(res);
    return res;
  }

  // public async userOrders(userId) {
  //   const res = camelizeKeys(
  //     await OrderDAO.query()
  //       .where('consumer_id', userId)
  //       .whereNot('state', STATES.STALE)
  //       .eager(eager)
  //       .orderBy('id', 'desc')
  //   );
  //   // console.log(res);
  //   return res;
  // }
  public async userOrders(userId: number, limit: number, after: number, filter: any) {
    const queryBuilder = OrderDAO.query().eager(eager);

    if (filter) {
      if (has(filter, 'state') && filter.state !== '') {
        queryBuilder.where(function() {
          this.where('state', filter.state);
        });
      }

      // if (has(filter, 'searchText') && filter.searchText !== '') {
      //   queryBuilder
      //     .from('order')
      //     .leftJoin('order_detail AS ld', 'ld.order_id', 'order.id')
      //     .where(function() {
      //       this.where(raw('LOWER(??) LIKE LOWER(?)', ['description', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.model', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.gear', `%${filter.searchText}%`]))
      //         .orWhere(raw('LOWER(??) LIKE LOWER(?)', ['ld.brand', `%${filter.searchText}%`]));
      //     });
    }
    const total = camelizeKeys(await queryBuilder.where('consumer_id', userId).whereNot('state', STATES.STALE)).length;

    const res = camelizeKeys(
      await queryBuilder
        .where('consumer_id', userId)
        .whereNot('state', STATES.STALE)
        .orderBy('id', 'desc')
        .limit(limit)
        .offset(after)
    );

    // console.log('res', res);
    return { userOrders: res, total };
  }
  public getTotal() {
    return knex('order')
      .countDistinct('id as count')
      .first();
  }

  public async order(id: number) {
    const res = camelizeKeys(
      await OrderDAO.query()
        .findById(id)
        .eager(eager)
        .orderBy('id', 'desc')
    );
    // console.log(res);
    return res;
  }

  public async addToCart(input) {
    // console.log(input);
    const cart = camelizeKeys(
      await OrderDAO.query()
        .where('consumer_id', input.consumerId)
        .where('state', STATES.STALE)
    )[0];

    let orderId;
    if (!cart) {
      // Create a STALE order
      const ids = await returnId(knex('order')).insert({
        consumer_id: input.consumerId,
        state: STATES.STALE
      });
      orderId = ids[0];
    } else {
      orderId = cart.id;
    }

    const orderDetail = await this.priceLineItem(input.orderDetail);
    await OrderDetail.query().insert(decamelizeKeys({ ...orderDetail, orderId }));
    return orderId;
  }

  /**
   * Fills in a line item from the database rather than from what the client
   * sent: the title, thumbnail and price of the listing, the price of the
   * chosen add-ons, and a copy of the chosen size. The size is required when
   * the listing is offered in sizes, and must be one of its sizes. It must be
   * in stock when newly chosen; `checkStock` is false for a size already in
   * the cart, so a size selling out does not block editing the rest. The
   * colour works the same way: required when the listing offers colours, and
   * must be one of them.
   */
  public async priceLineItem(detail: OrderDetail, checkStock = true) {
    const listing = camelizeKeys(
      await ListingDAO.query()
        .findById(detail.listingId)
        .eager('[listing_cost, listing_images, listing_sizes, listing_colors.[color]]')
    );
    if (!listing) {
      throw new Error('This piece is no longer available.');
    }

    const offersSizes = (listing.listingSizes || []).some(item => item.isActive);
    let listingSize = null;
    if (offersSizes) {
      if (!detail.listingSizeId) {
        throw new Error('Please select a size.');
      }
      listingSize = camelizeKeys(
        await ListingSize.query()
          .eager('size.[size_chart]')
          .where('listing_id', listing.id)
          .findById(detail.listingSizeId)
      );
      if (!listingSize || !listingSize.isActive) {
        throw new Error('That size is not offered for this piece.');
      }
      if (checkStock && listingSize.inventoryCount <= 0) {
        throw new Error(`Size ${listingSize.size.label} is sold out.`);
      }
    }

    const colors = (listing.listingColors || []).filter(item => item.isActive);
    let listingColor = null;
    if (colors.length) {
      if (!detail.listingColorId) {
        throw new Error('Please select a colour.');
      }
      listingColor = colors.find(item => item.id === detail.listingColorId);
      if (!listingColor) {
        throw new Error('That colour is not offered for this piece.');
      }
    }

    const { cost = 0, dailyDiscount = 0 } = listing.listingCost || {};
    const listingPrice = listing.isDiscount && dailyDiscount ? cost - (cost * dailyDiscount) / 100 : cost;
    const sizeExtraCost = listingSize ? listingSize.extraCost || 0 : 0;
    const addOns =
      addOnPrice(RING, detail.addRingOrPendant) +
      addOnPrice(POOJA, detail.pooja) +
      addOnPrice(LAB_CERTIFICATE, detail.labCertificate);

    return {
      ...detail,
      title: listing.title,
      thumbnail: listing.listingImages && listing.listingImages.length ? listing.listingImages[0].imageUrl : null,
      isOrderOptions: listing.isOrderOptions,
      cost: Math.round(listingPrice + sizeExtraCost + addOns),
      listingSizeId: listingSize ? listingSize.id : null,
      sizeLabel: listingSize ? listingSize.size.label : null,
      sizeUnit: listingSize ? listingSize.size.sizeChart.unit : null,
      sizeChartTitle: listingSize ? listingSize.size.sizeChart.title : null,
      sizeExtraCost: listingSize ? sizeExtraCost : null,
      listingColorId: listingColor ? listingColor.id : null,
      colorName: listingColor ? listingColor.color.name : null
    };
  }

  public async getCart(userId: number) {
    // To Do - Get or Create
    const res = camelizeKeys(
      await OrderDAO.query()
        .where('consumer_id', userId)
        .where('state', STATES.STALE)
        .eager(eager)
        .orderBy('id', 'desc')
    );

    if (!res.length) {
      // Create a STALE order
      const order_stale_id = await returnId(knex('order')).insert({
        consumer_id: userId,
        state: STATES.STALE
      });
      const order_stale = await this.order(order_stale_id);
      // console.log(order_stale);
      return order_stale;
    }

    // console.log(res);
    return res[0];
  }

  public async addOrder(params: Order) {
    const res = await OrderDAO.query().insertGraph(decamelizeKeys(params));
    return res.id;
  }

  public async editOrder(params: Order & Identifier) {
    if (params.orderDetails) {
      const saved = await knex('order_detail')
        .where('order_id', params.id)
        .select('id', 'listing_size_id');
      const savedSizeById = new Map(saved.map(row => [row.id, row.listing_size_id]));

      params.orderDetails = await Promise.all(
        params.orderDetails.map((detail: any) =>
          this.priceLineItem(detail, savedSizeById.get(detail.id) !== detail.listingSizeId)
        )
      );
    }
    const res = await OrderDAO.query().upsertGraph(decamelizeKeys(params));
    return res.id;
  }

  public async changeDateInCart(params: any) {
    const res = await returnId(
      knex('order_detail')
        .where('id', '=', params.id)
        .update({
          days: params.days,
          start_date: params.startDate,
          end_date: params.endDate,
          total_rent: params.totalRent
        })
    );
    return res;
  }

  public deleteOrderDetail(id: number) {
    return knex('order_detail')
      .where('id', '=', id)
      .del();
  }

  public async patchOrder(id: any, params: any) {
    // console.log('patchOrder called!');
    // To Do: This supposedly is'nt returning the id
    const order = await OrderDAO.query()
      .findById(id)
      .patch(params);
    // console.log(order);
    return order.id;
  }

  public async patchOrderDetail(id: any, params: any) {
    // console.log('patchOrderDetail called!');
    const orderDetail = await OrderDetail.query()
      .findById(id)
      .patch(params);
    // console.log(orderDetail);
    return orderDetail.id;
  }

  public deleteOrder(id: number) {
    return knex('order')
      .where('id', '=', id)
      .del();
  }

  public async asyncForEach(array: any, callback: any) {
    for (let index = 0; index < array.length; index++) {
      await callback(array[index], index, array);
    }
  }

  public async orderDetailsList(listingId: number) {
    const res = camelizeKeys(
      await OrderDetail.query()
        .eager(eager_od)
        .where('listing_id', listingId)
    );
    return res;
  }

  public async orderDetail(id: number) {
    const res = camelizeKeys(
      await OrderDetail.query()
        .eager('[order.[order_details]]')
        .findById(id)
    );
    return res;
  }

  public async patchAddress(cartId: number, id: number) {
    return returnId(
      knex('order')
        .where('id', '=', cartId)
        .update({ address_id: id })
    );
  }

  public async addPayment(params) {
    const res = camelizeKeys(await OrderPayment.query().insert(params));
    // console.log(res);
    return res;
  }

  public async patchOrderPayment(params) {
    const id = params.id;
    delete params.id;
    const payment = await OrderPayment.query()
      .patch(params)
      .findById(id);
    return camelizeKeys(payment);
  }

  public async getOrderPayment(id) {
    const res = camelizeKeys(await OrderPayment.query().findById(id));
    // console.log(res);
    return res;
  }
}

// OrderDetail model.
class OrderDetail extends Model {
  static get tableName() {
    return 'order_detail';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      order: {
        relation: Model.BelongsToOneRelation,
        modelClass: OrderDAO,
        join: {
          from: 'order_detail.order_id',
          to: 'order.id'
        }
      },
      listing: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingDAO,
        join: {
          from: 'order_detail.listing_id',
          to: 'listing.id'
        }
      },
      listing_size: {
        relation: Model.BelongsToOneRelation,
        modelClass: ListingSize,
        join: {
          from: 'order_detail.listing_size_id',
          to: 'listing_size.id'
        }
      }
    };
  }
}

export const OrderDetailDAO = new OrderDetail();

// OrderPayment model.
class OrderPayment extends Model {
  static get tableName() {
    return 'order_payment';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      order: {
        relation: Model.BelongsToOneRelation,
        modelClass: OrderDAO,
        join: {
          from: 'order_payment.order_id',
          to: 'order.id'
        }
      }
    };
  }
}
