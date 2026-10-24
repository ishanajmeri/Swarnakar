import { pick, isEmpty } from 'lodash';
import STATES from './constants/order_states';
import { PubSub, withFilter } from 'graphql-subscriptions';
import jwt from 'jsonwebtoken';
import withAuth from 'graphql-auth';
import { log } from '@gqlapp/core-common';
// import { knex, returnId, orderedFor } from '@gqlapp/database-server-ts';
import { Identifier, Order } from './sql';
import { TotalPrice } from '@gqlapp/order-client-react/components/CheckoutCartView';

// One line per item, with the size and colour it was ordered in where it has them.
const lineItemsHtml = (orderDetails: any[] = []) =>
  `<ul>${orderDetails
    .map(item => {
      const options = [
        item.sizeLabel && `${item.sizeChartTitle}: ${item.sizeLabel}`,
        item.colorName && `Colour: ${item.colorName}`
      ].filter(Boolean);
      return `<li>${item.title}${options.length ? ` (${options.join(', ')})` : ''} x ${item.quantity}</li>`;
    })
    .join('')}</ul>`;

// import { withFilter } from 'graphql-subscriptions';
import moment from 'moment';
import settings from '@gqlapp/config';

const Razorpay = require('razorpay');

const instance = new Razorpay({
  key_id: 'rzp_live_ASoNitZS9QEx70',
  key_secret: 'tnWMStfALrkFzIowuGysqrGt'
});

interface Edges {
  cursor: number;
  node: Order & Identifier;
}
const ORDERS_SUBSCRIPTION = 'orders_subscription';

const {
  auth: { secret, certificate, password },
  app
} = settings;

export default (pubsub: any) => ({
  Query: {
    async orders(obj, { limit, after, orderBy, filter }, { Order, req: { identity } }) {
      if (identity) {
        const edgesArray: Edges[] = [];
        const { orders, total } = await Order.getOrders(limit, after, orderBy, filter);
        const hasNextPage = total > after + limit;

        orders.map((ord: Order & Identifier, index: number) => {
          edgesArray.push({
            cursor: after + index,
            node: ord
          });
        });
        const endCursor = edgesArray.length > 0 ? edgesArray[edgesArray.length - 1].cursor : 0;

        return {
          totalCount: total,
          edges: edgesArray,
          pageInfo: {
            endCursor,
            hasNextPage
          }
        };
      } else {
        return null;
      }
    },
    // userOrders(obj, { userId }, { Order, req: { identity } }) {
    //   // To Do - Check if admin return with userId or identity.id

    //   if (identity) {
    //     return Order.userOrders(identity.id);
    //   } else {
    //     return null;
    //   }
    // },
    async userOrders(obj: any, { userId, limit, after, filter }: any, { Order, req: { identity } }: any) {
      // To Do - Check if admin return with userId or identity.id
      if (!userId) {
        userId = identity.id;
      }

      const edgesArray: Edges[] = [];
      const { userOrders, total } = await Order.userOrders(userId, limit, after, filter);
      const hasNextPage = total > after + limit;

      userOrders.map((ord: Order & Identifier, index: number) => {
        edgesArray.push({
          cursor: after + index,
          node: ord
        });
      });
      const endCursor = edgesArray.length > 0 ? edgesArray[edgesArray.length - 1].cursor : 0;

      return {
        totalCount: total,
        edges: edgesArray,
        pageInfo: {
          endCursor,
          hasNextPage
        }
      };
    },
    userDeliveries(obj, { userId }, { Order, req: { identity } }) {
      // To Do - Check if admin return with userId or identity.id

      if (identity) {
        return Order.userDeliveries(identity.id);
      } else {
        return null;
      }
    },
    order(obj: any, { id }: Identifier, { Order, req: { identity } }) {
      return Order.order(id);
    },
    getCart(obj: any, { userId }: any, { Order, req: { identity } }) {
      // To Do - Check if admin return with userId or identity.id

      const res = Order.getCart(identity.id);
      // const res = Order.getCart(userId);

      return res;
    },
    async orderPayment(obj, input, { Order, req: { identity } }) {
      if (identity) {
        // get order id from razorpay
        const cart = await Order.getCart(identity.id);
        const orderId = cart.id;

        const orderDetails = cart.orderDetails;

        // Total Rent
        const amount = TotalPrice(orderDetails);
        // console.log(amount);

        // const amount = 100000;
        const currency = 'INR';
        const receipt = `receipt-${orderId}`;
        const paymentCapture = 1;
        // const notes = 'some notes';
        // const rpInstance = await instance.orders.create({
        //   amount,
        //   currency,
        //   receipt,
        //   payment_capture
        // });
        let rpInstance;
        try {
          rpInstance = await instance.orders.create({
            amount: amount * 100,
            currency,
            receipt,
            payment_capture: paymentCapture
          });
        } catch (e) {
          // Razorpay rejects with a plain object, which GraphQL reports as "Unexpected error value".
          const description = (e && e.error && e.error.description) || 'Unknown payment gateway error';
          throw new Error(`Could not start payment: ${description}`);
        }
        // console.log(rpInstance);

        const objFinal = {
          order_id: orderId,
          razorpay_transaction_amount: rpInstance.amount,
          currency: rpInstance.currency,
          razorpay_order_id: rpInstance.id,
          status: rpInstance.status
        };
        const res = Order.addPayment(objFinal);
        // console.log(res);

        return res;
      } else {
        return null;
      }
    }
  },
  Mutation: {
    addToCart: withAuth(async (obj: any, { input }: any, { Order, req: { identity } }) => {
      // To Do - Check if admin
      try {
        if (!input.consumerId) {
          input.consumerId = identity.id;
        }
        const id = await Order.addToCart(input);
        if (id) {
          // console.log('resolver2', id);
          const orderItem = await Order.order(id);
          // console.log('resolver2', orderItem);
          pubsub.publish(ORDERS_SUBSCRIPTION, {
            ordersUpdated: {
              mutation: 'CREATED',
              node: orderItem
            }
          });
          return true;
        }
        return false;
      } catch (e) {
        return e;
      }
    }),
    changeDateInCart: withAuth(async (obj: any, { input }: any, context: any) => {
      // To Do - Check if admin
      try {
        const id = await context.Order.changeDateInCart(input);
        if (id) {
          return true;
        }
        return false;
      } catch (e) {
        return e;
      }
    }),
    addOrder: withAuth(async (obj: any, { input }: any, context: any) => {
      try {
        if (!input.userId) {
          input.userId = context.identity.id;
        }
        const id = await context.Order.addOrder(input);
        const order = await context.Order.order(id);

        return order;
      } catch (e) {
        return e;
      }
    }),
    editOrder: withAuth(async (obj: any, { input }: any, context: any) => {
      try {
        await context.Order.editOrder(input);
        const order = await context.Order.order(input.id);
        pubsub.publish(ORDERS_SUBSCRIPTION, {
          ordersUpdated: {
            mutation: 'CREATED',
            node: order
          }
        });
        return order;
      } catch (e) {
        return e;
      }
    }),
    patchOrder: withAuth(async (obj: any, { input }: any, { Order, User, req: { identity }, mailer }) => {
      try {
        // if (identity && identity.role === 'admin') {
        const id = input.id;
        // console.log(input);
        delete input.id;
        // console.log(input);
        await Order.patchOrder(id, input);
        const order = await Order.order(id);
        if (input.state.toLowerCase() === 'initiated' && order && mailer) {
          const user = await User.getUser(order.consumerId);
          // async email
          // const encodedToken = Buffer.from(emailToken).toString('base64');
          const url = `${__WEBSITE_URL__}/order-detail/${order.id}`;
          mailer.sendMail({
            from: `${app.name} <${process.env.EMAIL_SENDER || process.env.EMAIL_USER}>`,
            to: user.email,
            subject: `Regarding your ${app.name} order: ${order.id}`,
            html: `<p>Hi, ${user.username}!</p>
                <p>We have received your order.</p>
                <p>Below are your order details. Please click the following link to view the order details</p>
                <p><a href="${url}">${url}</a></p>
                <p>Order id: ${order.id}</p>
                ${lineItemsHtml(order.orderDetails)}
                <p>Total cost: ${TotalPrice(order.orderDetails)}</p>
                <p>This order will be delivered at: ${order.address.streetAddress1}, ${order.address.streetAddress2}, ${
              order.address.city
            }, ${order.address.state}, ${order.address.pinCode}</p>`
          });
          log.info(`Sent successful order placed email to: ${user.email}`);
        }

        pubsub.publish(ORDERS_SUBSCRIPTION, {
          ordersUpdated: {
            mutation: input.state.toLowerCase() === 'initiated' ? 'CREATED' : 'UPDATED',
            node: order
          }
        });
        return order;
        // } else {
        //   throw new Error("You don't have the rights to do that.");
        // }
      } catch (e) {
        return e;
      }
    }),
    deleteOrder: withAuth(async (obj: any, { id }: Identifier, context: any) => {
      const order = await context.Order.order(id);
      const isDeleted = await context.Order.deleteOrder(id);
      // console.log('order', order);
      const orderItem = await context.Order.order(order.orderDetail[0].orderId);
      if (isDeleted) {
        pubsub.publish(ORDERS_SUBSCRIPTION, {
          ordersUpdated: {
            mutation: 'UPDATED',
            node: orderItem
          }
        });
        return { id: order.id };
      } else {
        return { id: null };
      }
    }),

    deleteOrderDetail: withAuth(async (obj: any, { id }: any, context: any) => {
      const isDeleted = await context.Order.deleteOrderDetail(id);
      if (isDeleted) {
        const orderItem = await context.Order.getCart(context.req.identity.id);
        pubsub.publish(ORDERS_SUBSCRIPTION, {
          ordersUpdated: {
            mutation: 'DELETED',
            node: orderItem
          }
        });
        return true;
      } else {
        throw Error('Failed!');
      }
    }),
    patchAddress: withAuth(async (obj: any, { cartId, id }: any, { Order, req: { identity } }) => {
      try {
        await Order.patchAddress(cartId, id);
        const orderItem = await Order.order(cartId);
        // console.log('resolver2', orderItem);
        pubsub.publish(ORDERS_SUBSCRIPTION, {
          ordersUpdated: {
            mutation: 'ADDRESS_UPDATED',
            node: orderItem
          }
        });
        return true;
      } catch (e) {
        return e;
      }
    }),
    completedMail: withAuth(async (obj: any, { orderId, note }: any, { Order, User, req: { identity }, mailer }) => {
      try {
        if (identity && identity.role === 'admin') {
          if (mailer) {
            const order = await Order.order(orderId);
            const user = await User.getUser(order.consumerId);
            // async email
            // const encodedToken = Buffer.from(emailToken).toString('base64');
            const url = `${__WEBSITE_URL__}/order-detail/${order.id}`;
            mailer.sendMail({
              from: `${app.name} <${process.env.EMAIL_SENDER || process.env.EMAIL_USER}>`,
              to: user.email,
              subject: `Regarding your ${app.name} order: ${order.id}`,
              html: `<p>Hi, ${user.username}!</p>
                  <p>Your order has been dispatched.</p>
                  <p>Below are your order details. Please click the following link to view the order details</p>
                  <p><a href="${url}">${url}</a></p>
                  <p>Order id: ${order.id}</p>
                  ${lineItemsHtml(order.orderDetails)}
                  <p>Total cost: ${TotalPrice(order.orderDetails)}</p>
                  <p>This order will be delivered at: ${order.address.streetAddress1}, ${
                order.address.streetAddress2
              }, ${order.address.city}, ${order.address.state}, ${order.address.pinCode}</p>
                <p>${note}</p>
                `
            });
            log.info(`Sent successful order placed email to: ${user.email}`);
          }
        } else {
          throw new Error("You don't have the rights to do that.");
        }
        return true;
      } catch (e) {
        return e;
      }
    }),
    patchOrderPayment: withAuth(async (obj: any, { input }: any, context: any) => {
      try {
        // console.log(input);

        const finalObj = {
          id: input.id,
          razorpay_order_id: input.razorpayOrderId,
          razorpay_payment_id: input.razorpayPaymentId,
          razorpay_signature: input.razorpaySignature,
          status: input.status
        };
        const payment = await context.Order.patchOrderPayment(finalObj);
        const orderPayment = await context.Order.getOrderPayment(input.id);
        const orderUpdated = await context.Order.patchOrder(orderPayment.orderId, { state: STATES.INITIATED });
        // console.log('***********');
        // console.log(orderUpdated);
        // publish for order list
        // pubsub.publish(ORDERS_SUBSCRIPTION, {
        //   ordersUpdated: {
        //     mutation: 'UPDATED',
        //     id: order.id,
        //     node: order
        //   }
        // });
        // publish for edit order page
        // pubsub.publish(ORDER_SUBSCRIPTION, {
        //   orderUpdated: {
        //     mutation: 'UPDATED',
        //     id: order.id,
        //     node: order
        //   }
        // });
        return true;
      } catch (e) {
        return e;
      }
    })
  },
  Subscription: {
    ordersUpdated: {
      subscribe: withFilter(
        () => pubsub.asyncIterator(ORDERS_SUBSCRIPTION),
        (payload, variables) => {
          return payload.ordersUpdated.id === variables.id;
        }
      )
    }
  }
});
