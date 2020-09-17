import React, { useEffect, useState } from 'react';
import { compose, removeTypename } from '@gqlapp/core-common';
import { graphql } from 'react-apollo';
import { message } from 'antd';
import { enquireScreen } from 'enquire-js';

// import { Loader } from '@gqlapp/look-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import update from 'immutability-helper';

import { FormError } from '@gqlapp/forms-client-react';
import CURRENT_USER_QUERY from '@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql';
import DELETE_ORDER from '../graphql/DeleteCartItem.graphql';
import GET_CART_QUERY from '../graphql/GetCartQuery.graphql';
import ORDERS_SUBSCRIPTION from '../graphql/OrdersSubscription.graphql';
import EDIT_ORDER from '../graphql/EditOrder.graphql';

import CheckoutCartView from '../components/CheckoutCartView';

let isMobilee;
enquireScreen(b => {
  isMobilee = b;
});

const CheckoutCart = props => {
  const { getCart, editOrder } = props;
  const [isMobile, setIsMobile] = useState(isMobilee);

  useEffect(() => {
    enquireScreen(b => {
      setIsMobile(!!b);
    });
    const subscribe = subscribeToOrders(props.subscribeToMore);
    // console.log('use effect', subscribe);
    props.refetch();
    return () => subscribe();
  });

  const handleSubmit = async values => {
    // console.log('props', props, 'values', values);
    // delete values.addOnPrice;
    const index = getCart.orderDetails.indexOf(
      getCart.orderDetails.filter((order, index) => order.id === values.id)[0]
    );
    getCart.orderDetails[index] = values;
    // console.log('value', {
    //   id: getCart.id,
    //   state: getCart.state,
    //   orderDetails: Object.values(removeTypename(getCart.orderDetails))
    // });

    try {
      await editOrder({
        id: getCart.id,
        state: getCart.state,
        orderDetails: Object.values(removeTypename(getCart.orderDetails))
      });
    } catch (e) {
      throw Error(e);
    }
  };
  // console.log('props', props);
  return (
    <>
      {/* {props.currentUserLoading || props.cartLoading ? (
        <>Loading...</>
      ) : ( */}
      <CheckoutCartView
        order={props.getCart}
        onSubmit={handleSubmit}
        isMobile={isMobile}
        // deleteProduct={deleteProduct}
        // onSubmit={onSubmit}
        // cart={props.cart}
        {...props}
      />
      {/* )} */}
    </>
  );
};

const onAddOrder = (prev, node) => {
  // console.log('subscription add', prev, node);
  // ignore if duplicate
  // if (prev.blogs.some(item => node.id === item.id)) {
  //   return prev;
  // }
  return update(prev, {
    getCart: {
      $set: node
    }
  });
};

const onDeleteOrder = (prev, node) => {
  // console.log('subscription deleted');

  // ignore if not found
  if (prev.id !== node.id) {
    return prev;
  }

  return update(prev, {
    getCart: {
      $set: node
    }
  });
};

const subscribeToOrders = subscribeToMore =>
  subscribeToMore({
    document: ORDERS_SUBSCRIPTION,
    updateQuery: (
      prev,
      {
        subscriptionData: {
          data: {
            ordersUpdated: { mutation, node }
          }
        }
      }
    ) => {
      // console.log('subscribed');
      let newResult = prev;
      if (mutation === 'CREATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'UPDATED') {
        newResult = onAddOrder(prev, node);
      } else if (mutation === 'DELETED') {
        newResult = onDeleteOrder(prev, node);
      }
      return newResult;
    }
  });

export default compose(
  graphql(CURRENT_USER_QUERY, {
    props({ data: { loading, error, currentUser } }) {
      if (error) throw new Error(error);
      return {
        currentUserLoading: loading,
        currentUser
      };
    }
  }),
  graphql(GET_CART_QUERY, {
    props({ data: { loading, error, getCart, subscribeToMore, refetch } }) {
      if (error) {
        throw new Error(error);
      }
      return { cartLoading: loading, getCart, subscribeToMore, refetch };
    }
  }),
  graphql(EDIT_ORDER, {
    props: ({ mutate }) => ({
      editOrder: async input => {
        const {
          data: { editOrder }
        } = await mutate({
          variables: { input }
        });

        return editOrder;
      }
    })
  }),
  graphql(DELETE_ORDER, {
    props: ({ mutate, ownProps: { currentUser } }) => ({
      deleteOrderDetail: id => {
        mutate({
          variables: { id },
          optimisticResponse: {
            __typename: 'Mutation',
            deleteOrderDetail: {
              id: id,
              __typename: 'Order'
            }
          }
          //   update: async store => {
          //     const prev = store.readQuery({ query: GET_CART_QUERY });
          //     console.log('cachedFiles', prev);
          //     prev.getCart.orderDetails = prev.getCart.orderDetails.filter(item => item.id !== id);
          //     onDeleteOrder(prev, prev);
          //     // await store.writeQuery({
          //     //   query: GET_CART_QUERY,
          //     //   variable: { userId: currentUser && currentUser.id },
          //     //   data: {
          //     //     getCart: {
          //     //       orderDetails: {
          //     //         $splice: [[index, 1]],
          //     //       },
          //     //     },
          //     //   },
          //     // });
          //   },
        }),
          message.error('Order deleted.');
      }
    })
  }),
  translate('orders')
)(CheckoutCart);
